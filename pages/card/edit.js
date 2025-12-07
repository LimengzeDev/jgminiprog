var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), a = require("../../@babel/runtime/helpers/asyncToGenerator"), r = (getApp(), 
require("../../utils/request.js"));

Page({
    data: {
        cardNo: "",
        cardId: "",
        useWay: "",
        cardMaxMoney: "",
        deptName: "",
        useWayText: "",
        moneyTips: "",
        remark: ""
    },
    onLoad: function(e) {
        var a = JSON.parse(e.record || "{}");
        this.setData({
            cardId: a.cardId,
            cardNo: a.cardNo,
            cardMaxMoney: a.cardMaxMoney,
            deptName: a.deptName,
            useWayText: a.useWayText,
            moneyTips: "",
            remark: a.remark,
            useWay: a.useWay
        });
    },
    onUnload: function() {},
    moneyChange: function(e) {
        var a = e.detail.value, r = a ? "" : "金额不能为空";
        /^[0-9]+$/.test(a) || (r = "只能输入数字"), this.setData({
            cardMaxMoney: e.detail.value,
            moneyTips: r
        });
    },
    remarkChange: function(e) {
        var a = "";
        e.detail.value.length > 30 && (a = "不能超过20个字符"), this.setData({
            remark: e.detail.value,
            moneyTips: a
        });
    },
    edit: function() {
        var t = this;
        return a(e().mark(function a() {
            var n, o;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return t.setData({
                        confirmVisible: !1
                    }), wx.showLoading({
                        title: "提交中..."
                    }), n = "", e.prev = 3, e.next = 6, r.jsonPost("/member/card/update", {
                        cardId: t.data.cardId,
                        cardMaxMoney: t.data.cardMaxMoney,
                        remark: t.data.remark
                    });

                  case 6:
                    o = e.sent, wx.hideLoading(), 200 == o.code ? (n = "更新成功", setTimeout(function() {
                        wx.redirectTo({
                            url: "/pages/card/card"
                        });
                    }, 1500)) : n = o.msg || "添加失败", e.next = 16;
                    break;

                  case 11:
                    e.prev = 11, e.t0 = e.catch(3), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(e.t0)), 
                    n = "网络异常";

                  case 16:
                    return e.prev = 16, n && wx.showToast({
                        title: n,
                        icon: "none"
                    }), e.finish(16);

                  case 19:
                  case "end":
                    return e.stop();
                }
            }, a, null, [ [ 3, 11, 16, 19 ] ]);
        }))();
    }
});