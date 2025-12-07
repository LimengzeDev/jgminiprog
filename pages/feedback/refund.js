var e = require("../../@babel/runtime/helpers/interopRequireDefault").default, t = require("../../@babel/runtime/helpers/regeneratorRuntime"), n = require("../../@babel/runtime/helpers/asyncToGenerator"), a = e(require("../../miniprogram_npm/@vant/weapp/toast/toast")), r = getApp(), i = require("../../utils/request.js");

Page({
    data: {
        contentTips: "",
        contact: "",
        phoneTips: "",
        refundType: "",
        refundMoney: "",
        orderCode: "",
        deptId: "",
        content: "",
        radioValue: "毕业退款",
        activeTabId: null,
        indicatorWidth: 0,
        tabitemrefund: {},
        tabitemrefundLog: {},
        refundList: [],
        refundPage: [],
        refundListPage: {
            total: 0,
            curr: 1,
            deptId: "",
            operators: [],
            isSelectedAll: !0,
            selecting: !1
        }
    },
    onLoad: function(e) {
        this.setData({
            refundType: e.refundType,
            refundMoney: e.refundMoney,
            orderCode: e.orderCode,
            deptId: e.deptId
        });
    },
    onReady: function() {
        var e = wx.createSelectorQuery().in(this), t = this;
        t.animation = wx.createAnimation(), e.select("#tabitemrefund").boundingClientRect(function(e) {
            t.setData({
                tabitemCharge: e
            });
        }), e.select("#tabitemrefundLog").boundingClientRect(function(e) {
            t.setData({
                tabitemCharge: e
            });
        }), e.exec(), this.queryRefund(this.data.refundListPage.curr, !0), this.setActiveTab("tabitemrefund");
    },
    setContent: function(e) {
        var t = e.detail.value, n = t ? "" : "反馈内容不能为空";
        this.setData({
            content: t,
            contentTips: n
        });
    },
    submit: function() {
        this.data.content ? (this.setData({
            content: this.data.content
        }), this.submitForm()) : this.setData({
            contentTips: "退款原因不能为空"
        });
    },
    submitForm: function() {
        var e = this;
        return n(t().mark(function n() {
            var s;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: "正在提交数据"
                    }), t.prev = 1, t.next = 4, i.jsonPost("/member/apply/add", {
                        memId: e.data.userInfo.user.memId,
                        applyReason: e.data.content,
                        appId: r.globalData.appId
                    });

                  case 4:
                    s = t.sent, wx.hideLoading(), 200 == s.code ? (wx.redirectTo({
                        url: "./success"
                    }), wx.requestSubscribeMessage({
                        tmplIds: [ "CuWWPS4pnc7PYICsyV7nKstL1bxXRrJLdmnO8yvQHC4" ],
                        success: function(e) {}
                    })) : (e.setData({
                        paths: []
                    }), (0, a.default)(s.msg || "提交失败")), t.next = 13;
                    break;

                  case 9:
                    t.prev = 9, t.t0 = t.catch(1), console.log("异常信息: " + JSON.stringify(t.t0)), wx.redirectTo({
                        url: "../index/index?hitMsg=网络异常"
                    });

                  case 13:
                    return t.prev = 13, t.finish(13);

                  case 15:
                  case "end":
                    return t.stop();
                }
            }, n, null, [ [ 1, 9, 13, 15 ] ]);
        }))();
    },
    tabclick: function(e) {
        var t = e.target.id;
        this.setActiveTab(t);
    },
    tabChange: function(e) {
        var a = this;
        return n(t().mark(function n() {
            var r;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    r = e.detail.currentItemId, console.log("currentTab=" + r), "tabitemrefundLog" === r && (console.log("htx"), 
                    0 == a.data.refundList.length && a.queryRefund(1, !0)), a.setActiveTab(r);

                  case 4:
                  case "end":
                    return t.stop();
                }
            }, n);
        }))();
    },
    setActiveTab: function(e) {
        var t = this.data[e];
        t && (this.animation.width(t.width).translate(t.left, 0), this.setData({
            activeTabId: e,
            indicatorAnim: this.animation.step().export()
        }));
    },
    queryRefund: function(e, a) {
        var r = this;
        return n(t().mark(function n() {
            var s, o, u, c;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (r.setData({
                        isLoding: !0
                    }), !(r.data.refundPage.length > 0)) {
                        t.next = 6;
                        break;
                    }
                    if (!r.data.refundPage.find(function(t) {
                        return t == e;
                    }) || a) {
                        t.next = 6;
                        break;
                    }
                    return console.log("该页码已经存在：" + e), t.abrupt("return");

                  case 6:
                    return wx.showLoading({
                        title: "加载中..."
                    }), r.getUserStore(), s = {
                        pageNum: e,
                        pageSize: 10,
                        memId: r.data.userInfo.user.memId
                    }, t.prev = 9, t.next = 12, i.get("/member/apply/list", s);

                  case 12:
                    o = t.sent, wx.hideLoading(), 200 == o.code ? (o.rows.forEach(function(e) {
                        e.tab = "tabitemrefundLog";
                    }), u = a ? o.rows : r.data.refundList.concat(o.rows), (c = a ? [] : r.data.refundPage).push(e), 
                    r.setData({
                        refundList: u,
                        "refundListPage.total": Math.ceil(o.total / s.pageSize),
                        "refundListPage.curr": e,
                        offline: !1,
                        first: !1,
                        refundPage: c
                    })) : wx.showToast({
                        title: o.msg || "申请单数据加载失败",
                        icon: "none"
                    }), t.next = 22;
                    break;

                  case 17:
                    t.prev = 17, t.t0 = t.catch(9), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(t.t0)), 
                    wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 22:
                    return t.prev = 22, r.setData({
                        isLoding: !1
                    }), t.finish(22);

                  case 25:
                  case "end":
                    return t.stop();
                }
            }, n, null, [ [ 9, 17, 22, 25 ] ]);
        }))();
    },
    getUserStore: function() {
        this.setData({
            userInfo: wx.getStorageSync("userInfoData") || {}
        });
    },
    setUserStore: function(e) {
        var t = this.getUserStore();
        Object.assign(t, e), wx.setStorageSync("userInfoData", t);
    }
});