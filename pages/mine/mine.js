var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), i = require("../../utils/request.js");

getApp();

Page({
    data: {
        walletList: [],
        first: !0,
        offline: !1,
        isLogin: !1
    },
    onShow: function() {},
    getWalletList: function() {
        var n = this;
        return t(e().mark(function t() {
            var r, a;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: "提交中..."
                    }), r = "", e.prev = 2, e.next = 5, i.get("/member/wallet/walletList");

                  case 5:
                    200 == (a = e.sent).code ? n.setData({
                        walletList: a.data
                    }) : r = a.msg || "查询失败", e.next = 13;
                    break;

                  case 9:
                    e.prev = 9, e.t0 = e.catch(2), console.log("异常信息: " + JSON.stringify(e.t0)), r = "网络异常";

                  case 13:
                    return e.prev = 13, wx.hideLoading(), r && wx.showToast({
                        title: r,
                        icon: "none"
                    }), e.finish(13);

                  case 17:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 2, 9, 13, 17 ] ]);
        }))();
    },
    toIndex: function() {
        wx.redirectTo({
            url: "/pages/index/index"
        });
    },
    reload: function() {
        this.getWalletList();
    },
    onOAuth: function(e) {
        this.data.isLogin || (e.detail.login && this.setData({
            isLogin: !0
        }), this.getWalletList());
    }
});