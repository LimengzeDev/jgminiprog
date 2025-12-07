var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), a = (getApp(), 
require("../../utils/util.js"), require("../../utils/request.js"));

Page({
    data: {
        tabitemConsume: {},
        tabitemCharge: {},
        activeTabId: null,
        indicatorWidth: 0,
        indicatorOffset: -100,
        offline: !1,
        first: !0,
        isLoding: !1,
        consumeList: [],
        chargeList: [],
        consumePages: [],
        chargePages: [],
        consumeListPage: {
            total: 0,
            curr: 1,
            deptId: "",
            operators: [],
            isSelectedAll: !0,
            selecting: !1
        },
        chargeListPage: {
            total: 0,
            curr: 1,
            deptId: "",
            operators: [],
            isSelectedAll: !0,
            selecting: !1
        }
    },
    onReady: function() {
        var e = wx.createSelectorQuery().in(this), t = this;
        t.animation = wx.createAnimation(), e.select("#tabitemConsume").boundingClientRect(function(e) {
            t.setData({
                tabitemConsume: e
            });
        }), e.select("#tabitemCharge").boundingClientRect(function(e) {
            t.setData({
                tabitemCharge: e
            });
        }), e.exec(), this.loadData(), this.queryConsumeLog(this.data.consumeListPage.curr, !0), 
        this.setActiveTab("tabitemConsume");
    },
    setOffline: function(e) {
        this.setData({
            offline: e
        });
    },
    loadData: function() {
        var a = this;
        return t(e().mark(function t() {
            var s, r;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.next = 2, a.getFilterData();

                  case 2:
                    s = e.sent, r = s.map(function(e) {
                        return e.selected = !0, e.scanSelected = !0, e;
                    }), a.setData({
                        "consumeListPage.operators": r,
                        "chargeListPage.operators": r,
                        "consumeListPage.isSelectAll": !0,
                        "chargeListPage.isSelectAll": !0
                    });

                  case 5:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))();
    },
    getFilterData: function() {
        return t(e().mark(function t() {
            var s;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: "加载中..."
                    }), e.prev = 1, e.next = 4, a.get("/member/member/filterData");

                  case 4:
                    if (s = e.sent, wx.hideLoading(), 200 != s.code) {
                        e.next = 10;
                        break;
                    }
                    return e.abrupt("return", s.data);

                  case 10:
                    wx.showToast({
                        title: s.msg || "过滤数据加载失败",
                        icon: "none"
                    });

                  case 11:
                    e.next = 18;
                    break;

                  case 13:
                    e.prev = 13, e.t0 = e.catch(1), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(e.t0)), 
                    wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 18:
                    return e.prev = 18, e.finish(18);

                  case 20:
                    return e.abrupt("return", {});

                  case 21:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 1, 13, 18, 20 ] ]);
        }))();
    },
    queryChargeLog: function(s, r) {
        var n = this;
        return t(e().mark(function t() {
            var i, c, o, u;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (n.setData({
                        isLoding: !0
                    }), !n.data.chargePages.find(function(e) {
                        return e == s;
                    }) || r) {
                        e.next = 5;
                        break;
                    }
                    return console.log("该页码已经存在：" + s), e.abrupt("return");

                  case 5:
                    return wx.showLoading({
                        title: "加载中..."
                    }), i = {
                        pageNum: s,
                        pageSize: 10,
                        deptId: n.data.chargeListPage.isSelectedAll ? "" : n.data.chargeListPage.deptId
                    }, e.prev = 7, e.next = 10, a.get("/member/charge/list", i);

                  case 10:
                    c = e.sent, wx.hideLoading(), 200 == c.code ? (c.rows.forEach(function(e) {
                        e.tab = "charge";
                    }), o = r ? c.rows : n.data.chargeList.concat(c.rows), (u = r ? [] : n.data.chargePages).push(s), 
                    n.setData({
                        chargeList: o,
                        "chargeListPage.total": Math.ceil(c.total / i.pageSize),
                        "chargeListPage.curr": s,
                        offline: !1,
                        first: !1,
                        chargePages: u
                    })) : wx.showToast({
                        title: c.msg || "充值数据加载失败",
                        icon: "none"
                    }), e.next = 20;
                    break;

                  case 15:
                    e.prev = 15, e.t0 = e.catch(7), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(e.t0)), 
                    wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 20:
                    return e.prev = 20, n.setData({
                        isLoding: !1
                    }), e.finish(20);

                  case 23:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 7, 15, 20, 23 ] ]);
        }))();
    },
    queryConsumeLog: function(s, r) {
        var n = this;
        return t(e().mark(function t() {
            var i, c, o, u;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (n.setData({
                        isLoding: !0
                    }), !n.data.consumePages.find(function(e) {
                        return e == s;
                    }) || r) {
                        e.next = 5;
                        break;
                    }
                    return console.log("该页码已经存在：" + s), e.abrupt("return");

                  case 5:
                    return wx.showLoading({
                        title: "加载中..."
                    }), i = {
                        pageNum: s,
                        pageSize: 10,
                        deptId: n.data.consumeListPage.isSelectedAll ? "" : n.data.consumeListPage.deptId
                    }, e.prev = 7, e.next = 10, a.get("/member/consume/list", i);

                  case 10:
                    if (c = e.sent, wx.hideLoading(), 200 != c.code) {
                        e.next = 22;
                        break;
                    }
                    if (c.rows) {
                        e.next = 15;
                        break;
                    }
                    return e.abrupt("return");

                  case 15:
                    c.rows.forEach(function(e) {
                        e.tab = "consume";
                    }), o = r ? c.rows : n.data.consumeList.concat(c.rows), (u = r ? [] : n.data.consumePages).push(s), 
                    n.setData({
                        consumeList: o,
                        "consumeListPage.total": Math.ceil(c.total / i.pageSize),
                        "consumeListPage.curr": s,
                        offline: !1,
                        first: !1,
                        consumePages: u
                    }), e.next = 23;
                    break;

                  case 22:
                    wx.showToast({
                        title: c.msg || "消费数据加载失败",
                        icon: "none"
                    });

                  case 23:
                    e.next = 30;
                    break;

                  case 25:
                    e.prev = 25, e.t0 = e.catch(7), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(e.t0)), 
                    wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 30:
                    return e.prev = 30, n.setData({
                        isLoding: !1
                    }), e.finish(30);

                  case 33:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 7, 25, 30, 33 ] ]);
        }))();
    },
    tabChange: function(a) {
        var s = this;
        return t(e().mark(function t() {
            var r;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    r = a.detail.currentItemId, console.log("currentTab=" + r), e.t0 = r, e.next = "tabitemConsume" === e.t0 ? 5 : "tabitemCharge" === e.t0 ? 7 : 11;
                    break;

                  case 5:
                    return 0 == s.data.consumeList.length && s.queryConsumeLog(1, !0), e.abrupt("break", 12);

                  case 7:
                    if (0 != s.data.chargeList.length) {
                        e.next = 10;
                        break;
                    }
                    return e.next = 10, s.queryChargeLog(1, !0);

                  case 10:
                  case 11:
                    return e.abrupt("break", 12);

                  case 12:
                    s.setActiveTab(r);

                  case 13:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))();
    },
    tabclick: function(e) {
        var t = e.target.id;
        this.setActiveTab(t);
    },
    setActiveTab: function(e) {
        var t = this.data[e];
        t && (this.animation.width(t.width).translate(t.left, 0), this.setData({
            activeTabId: e,
            indicatorAnim: this.animation.step().export()
        }));
    },
    chargeListToBtom: function() {
        var e = this.data.chargeListPage, t = e.curr;
        t < e.total && 0 == this.data.isLoding && this.queryChargeLog(++t, !1);
    },
    consumeListToBtom: function() {
        var e = this.data.consumeListPage, t = e.curr;
        t < e.total && 0 == this.data.isLoding && this.queryConsumeLog(++t, !1);
    },
    toCharge: function() {
        wx.navigateTo({
            url: "../mine/mine"
        });
    },
    toIndex: function() {
        wx.navigateBack();
    },
    reload: function() {
        this.loadData();
    },
    showConsumeOperator: function() {
        this.setData({
            "consumeListPage.selecting": !0
        });
    },
    consumeFilterCommit: function() {
        var a = this;
        return t(e().mark(function t() {
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return a.setData({
                        "consumeListPage.selecting": !1
                    }), e.next = 3, a.queryConsumeLog(1, !0);

                  case 3:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))();
    },
    chargeFilterCommit: function() {
        var a = this;
        return t(e().mark(function t() {
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return a.setData({
                        "chargeListPage.selecting": !1
                    }), e.next = 3, a.queryChargeLog(1, !0);

                  case 3:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))();
    },
    consumeSelectAll: function() {
        var e = !this.data.consumeListPage.isSelectedAll, t = this.data.consumeListPage.operators.map(function(t) {
            return t.selected = e, t.scanSelected = e, t;
        });
        this.setData({
            "consumeListPage.operators": t,
            "consumeListPage.isSelectedAll": e
        });
    },
    updateConsumeSelectedAllStatus: function() {
        this.setData({
            "consumeListPage.isSelectedAll": this.data.consumeListPage.operators.reduce(function(e, t) {
                return e && t.scanSelected;
            }, !0)
        });
    },
    chargeSelectAll: function() {
        var e = !this.data.chargeListPage.isSelectedAll, t = this.data.chargeListPage.operators.map(function(t) {
            return t.selected = e, t.scanSelected = e, t;
        });
        this.setData({
            "chargeListPage.operators": t,
            "chargeListPage.isSelectedAll": e
        });
    },
    updateChargeSelectedAllStatus: function() {
        this.setData({
            "chargeListPage.isSelectedAll": this.data.chargeListPage.operators.reduce(function(e, t) {
                return e && t.scanSelected;
            }, !0)
        });
    },
    selectConsumeOperator: function(e) {
        var t = e.currentTarget.dataset.id, a = this.data.consumeListPage.operators.map(function(e) {
            return e.deptId === t ? (e.scanSelected = !0, e.selected = !0) : (e.scanSelected = !1, 
            e.selected = !1), e;
        });
        this.setData({
            "consumeListPage.deptId": t,
            "consumeListPage.operators": a
        }), this.updateConsumeSelectedAllStatus();
    },
    selectChargeOperator: function(e) {
        var t = e.currentTarget.dataset.id, a = this.data.chargeListPage.operators.map(function(e) {
            return e.deptId === t ? (e.scanSelected = !0, e.selected = !0) : (e.scanSelected = !1, 
            e.selected = !1), e;
        });
        this.setData({
            "chargeListPage.deptId": t,
            "chargeListPage.operators": a
        }), this.updateChargeSelectedAllStatus();
    },
    showChargeOperator: function() {
        this.setData({
            "chargeListPage.selecting": !0
        });
    }
});