var t = require("../../@babel/runtime/helpers/interopRequireDefault").default, n = require("../../@babel/runtime/helpers/regeneratorRuntime"), r = require("../../@babel/runtime/helpers/asyncToGenerator"), o = t(require("../../miniprogram_npm/@vant/weapp/dialog/dialog")), a = require("../../utils/request.js");

getApp();

Component({
    properties: {
        record: {
            type: Object
        }
    },
    methods: {
        toMoney: function(e) {
            wx.navigateTo({
                url: "../money/money?record=" + JSON.stringify(e.currentTarget.dataset.record)
            });
        },
        toRefund: function(e) {
            var t = this.data.record.chargeBalance + this.data.record.giftBalance;
            wx.navigateTo({
                url: "../feedback/refund?refundType=1&refundMoney=" + t + "&deptId=" + this.data.record.deptId
            });
        },
        delAccountClick: function(e) {
            var t = this;
            e.currentTarget.dataset.record.chargeBalance + e.currentTarget.dataset.record.giftBalance > 1e-5 ? wx.showToast({
                title: "该钱包余额不为零，不能删除",
                icon: "none"
            }) : o.default.alert({
                title: "删除钱包",
                message: "是否确认删【".concat(e.currentTarget.dataset.record.deptName, "】的钱包"),
                showConfirmButton: !0,
                showCancelButton: !0
            }).then(function() {
                wx.showLoading({
                    title: ""
                }), a.jsonPost("/member/wallet/remove", {
                    walletId: e.currentTarget.dataset.record.walletId
                }).then(function(e) {
                    200 == e.code ? (wx.showToast({
                        title: "删除成功",
                        icon: "none"
                    }), t.triggerEvent("reloadEvent", "刷新数组")) : wx.showToast({
                        title: e.msg || "删除失败",
                        icon: "none"
                    });
                }).catch(function(e) {
                    console.log("异常信息: " + JSON.stringify(e)), wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });
                }).finally(function() {
                    wx.hideLoading();
                });
            }).catch(function() {}).finally(function() {});
        }
    },
    removeWallet: function() {
        var t = this;
        return r(n().mark(function r() {
            var o;
            return n().wrap(function(n) {
                for (;;) switch (n.prev = n.next) {
                  case 0:
                    return t.setData({
                        foundVisible: !1
                    }), wx.showLoading({
                        title: "提交中..."
                    }), n.prev = 2, n.next = 5, a.jsonPost("/member/wallet/remove", {
                        walletId: e.currentTarget.dataset.record.walletId
                    });

                  case 5:
                    o = n.sent, wx.hideLoading(), 200 == o.code ? (wx.showToast({
                        title: "删除成功",
                        icon: "none"
                    }), t.getCardList()) : wx.showToast({
                        title: o.msg || "提交失败",
                        icon: "none"
                    }), n.next = 15;
                    break;

                  case 10:
                    n.prev = 10, n.t0 = n.catch(2), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(n.t0)), 
                    wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 15:
                    return n.prev = 15, n.finish(15);

                  case 17:
                  case "end":
                    return n.stop();
                }
            }, r, null, [ [ 2, 10, 15, 17 ] ]);
        }))();
    }
});