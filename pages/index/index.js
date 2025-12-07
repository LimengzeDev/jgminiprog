var e = require("../../@babel/runtime/helpers/interopRequireDefault").default, t = require("../../@babel/runtime/helpers/regeneratorRuntime"), a = require("../../@babel/runtime/helpers/asyncToGenerator"), n = (e(require("../../miniprogram_npm/@vant/weapp/dialog/dialog")), 
require("../../utils/log.js")), r = getApp(), o = require("../../utils/request.js"), s = require("../../utils/util.js"), i = new n.Logs(), c = function() {
    return {
        userInfo: {},
        isLogin: !1,
        canIUse: wx.canIUse("button.open-type.getUserInfo"),
        menus: [ {
            img: "ic",
            name: "卡片管理",
            url: "../card/card"
        }, {
            img: "record",
            name: "交易记录",
            url: "../record/record"
        }, {
            img: "feedback",
            name: "意见反馈",
            url: "../feedback/feedback"
        }, {
            img: "people",
            name: "我的账户",
            url: "../mine/mine"
        } ],
        background: [ "demo-text-1", "demo-text-2", "demo-text-3" ],
        indicatorDots: !0,
        vertical: !1,
        autoplay: !0,
        interval: 2e3,
        duration: 500,
        swiperBck: []
    };
};

Page({
    data: c(),
    onLoad: function(e) {
        if (i.info("index onLoad:" + JSON.stringify(e)), e.hitMsg && "undefined" != e.hitMsg && wx.showToast({
            title: e.hitMsg,
            icon: "none",
            duration: 3e3
        }), this.setData(c()), !e.notJump) {
            var t = e.q;
            if (t) {
                t = decodeURIComponent(t);
                var a = s.getUrlParam(t, "d"), n = s.getUrlParam(t, "n"), r = s.getUrlParam(t, "c");
                i.info("index params: deviceId=" + a + "&devNo=" + n + "&cardNum=" + r);
                var o = getApp();
                o.globalData.deviceId = a, o.globalData.cardNum = r, o.globalData.devNo = n;
            }
        }
    },
    onReady: function() {},
    onShow: function(e) {
        this.loadData();
    },
    loadData: function() {
        var e = this;
        return new Promise(function() {
            var n = a(t().mark(function a(n, r) {
                var o, s, c, u, d;
                return t().wrap(function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        if (o = getApp(), s = o.globalData.token && o.globalData.userInfo, i.info("isLogin=:" + !!s), 
                        !s) {
                            t.next = 22;
                            break;
                        }
                        if (e.setData({
                            isLogin: !0,
                            userInfo: o.globalData.userInfo
                        }), c = o.globalData.deviceId, u = o.globalData.cardNum, d = o.globalData.deptId, 
                        !c) {
                            t.next = 14;
                            break;
                        }
                        i.info("jump to deviceId：" + c), o.globalData.deviceId = "", e.handleDevice(c), 
                        t.next = 22;
                        break;

                      case 14:
                        if (!u) {
                            t.next = 21;
                            break;
                        }
                        return t.next = 17, e.cardBindQuery(u);

                      case 17:
                        "200" == t.sent.code && (i.info("jump to cardNum：" + u), o.globalData.cardNum = "", 
                        wx.navigateTo({
                            url: "../card/card?cardNum=".concat(u)
                        })), t.next = 22;
                        break;

                      case 21:
                        d && (i.info("bind to deptId：" + d), o.globalData.deptId = "", e.handleDept(d));

                      case 22:
                      case "end":
                        return t.stop();
                    }
                }, a);
            }));
            return function(e, t) {
                return n.apply(this, arguments);
            };
        }());
    },
    cardBindQuery: function(e) {
        return a(t().mark(function a() {
            var n;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return t.next = 2, o.get("/member/card/bindQuery", {
                        cardNum: e
                    });

                  case 2:
                    return n = t.sent, t.abrupt("return", n);

                  case 4:
                  case "end":
                    return t.stop();
                }
            }, a);
        }))();
    },
    messageSubscribe: function() {
        return new Promise(function(e) {
            setTimeout(function() {
                e(o.get("/member/member/getInfo").then(function(e) {
                    console.log("res:" + e.code), 200 === e.code && "1" != e.user.messageEmpowerStatus && (console.log("判断该用户是否授权订阅了消息，如果未授权，则需引导授权"), 
                    wx.showModal({
                        title: "提示",
                        content: "请授权开启订阅消息通知权限",
                        showCancel: !0,
                        success: function(e) {
                            e.confirm && wx.requestSubscribeMessage({
                                tmplIds: [ "Xi_27bZQk2IDhXtBhKTtq47KgL1k3Ym-IarMdW6utaM", "w27TNZQ5tdvalLxmz8eu5TYY_ma70ArWrtUc7gS2D3A" ],
                                success: function(e) {
                                    o.jsonPost("/member/member/updateEmpowerStatus?empowerStatus=1");
                                },
                                fail: function(e) {
                                    console.log("订阅消息 失败 ");
                                }
                            });
                        }
                    }));
                }).catch(function(e) {
                    console.log("用户消息请求失败", e);
                }));
            }, 500);
        });
    },
    jumpPanelEventClick: function(e) {
        wx.navigateTo({
            url: "../webview/webview?panel=index&&url=".concat(e.currentTarget.dataset.url)
        });
    },
    gotoInfoPanelClickEvent: function() {
        wx.navigateTo({
            url: "/pages/userInfo/userInfo"
        });
    },
    deviceRepairClickEvent: function() {
        wx.navigateTo({
            url: "/pages/repair/repair"
        });
    },
    scanQrcode: function() {
        var e = this;
        wx.scanCode({
            onlyFromCamera: !0,
            success: function(t) {
                var a = t.result, n = s.getUrlParam(a, "d"), r = s.getUrlParam(a, "c"), o = (s.getUrlParam(a, "n"), 
                s.getUrlParam(a, "m"));
                r ? wx.navigateTo({
                    url: "../card/card?cardNum=".concat(r, "&jump=true")
                }) : n ? e.handleDevice(n) : o ? e.handleDept(o) : wx.showToast({
                    title: "无效二维码：" + a,
                    icon: "none"
                });
            }
        });
    },
    handleDevice: function(e) {
        var n = this;
        return a(t().mark(function a() {
            var r, s, c, u, d, l;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), r = "", t.prev = 2, t.next = 5, o.get("/device/device/query", {
                        deviceId: e
                    });

                  case 5:
                    if (s = t.sent, wx.hideLoading(), 200 != s.code) {
                        t.next = 18;
                        break;
                    }
                    if (c = s.data, u = getApp(), n.data.userInfo.deptName == c.deptName && n.data.userInfo.deptId == c.deptId || (d = n.selectComponent("#OAuth").getUserStore(), 
                    l = Object.assign(d.user, {
                        deptId: c.deptId,
                        deptName: c.deptName
                    }), n.setData({
                        userInfo: l
                    }), n.selectComponent("#OAuth").setUserStore({
                        user: l
                    }), u.globalData.userInfo = l), i.info("设备应用场景：" + c.senseClass + ", 消费支付模式：" + c.consumePayMode), 
                    c.consumePayMode) {
                        t.next = 15;
                        break;
                    }
                    return wx.showToast({
                        title: "设备不支持扫码消费模式",
                        icon: "none"
                    }), t.abrupt("return");

                  case 15:
                    "consume" === c.senseClass || "fixed_amount" === c.senseClass ? (i.info("转到消费页面"), 
                    wx.navigateTo({
                        url: "../consume/consume?deviceId=".concat(e, "&jump=true")
                    })) : "cabinet" === c.senseClass ? (i.info("转到订单支付页面"), wx.navigateTo({
                        url: "../orderpay/orderpay?deviceId=".concat(e, "&jump=true")
                    })) : "transfer" === c.senseClass || "recharge" === c.senseClass || "report" === c.senseClass ? (r = "不支持场景", 
                    i.info(r)) : (i.info("未知应用场景，默认转到消费页面"), wx.navigateTo({
                        url: "../consume/consume?deviceId=".concat(e, "&jump=true")
                    })), t.next = 19;
                    break;

                  case 18:
                    r = s.msg;

                  case 19:
                    t.next = 25;
                    break;

                  case 21:
                    t.prev = 21, t.t0 = t.catch(2), i.error("异常信息: " + JSON.stringify(t.t0)), r = "网络异常";

                  case 25:
                    return t.prev = 25, r && wx.showToast({
                        title: r,
                        icon: "none"
                    }), t.finish(25);

                  case 28:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 2, 21, 25, 28 ] ]);
        }))();
    },
    handleDept: function(e) {
        var n = this;
        return a(t().mark(function a() {
            var r, s, c, u, d, l;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), r = "", t.prev = 2, t.next = 5, o.get("/merchant/merchant/bind", {
                        deptId: e
                    });

                  case 5:
                    s = t.sent, wx.hideLoading(), 200 == s.code ? (c = s.data, u = getApp(), n.data.userInfo.deptName == c.deptName && n.data.userInfo.deptId == c.deptId || (d = n.selectComponent("#OAuth").getUserStore(), 
                    l = Object.assign(d.user, {
                        deptId: c.deptId,
                        deptName: c.deptName
                    }), n.setData({
                        userInfo: l
                    }), n.selectComponent("#OAuth").setUserStore({
                        user: l
                    }), u.globalData.userInfo = l)) : r = s.msg, t.next = 14;
                    break;

                  case 10:
                    t.prev = 10, t.t0 = t.catch(2), i.error("异常信息: " + JSON.stringify(t.t0)), r = "网络异常";

                  case 14:
                    return t.prev = 14, r && wx.showToast({
                        title: r,
                        icon: "none"
                    }), t.finish(14);

                  case 17:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 2, 10, 14, 17 ] ]);
        }))();
    },
    queryCard: function(e) {
        return a(t().mark(function a() {
            var n;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), t.next = 3, o.get("/member/card/query", {
                        cardNum: e
                    });

                  case 3:
                    if (n = t.sent, wx.hideLoading(), 200 !== n.code) {
                        t.next = 9;
                        break;
                    }
                    return t.abrupt("return", n.data);

                  case 9:
                    i.error(n.msg), wx.showToast({
                        title: n.msg,
                        icon: "none"
                    });

                  case 11:
                    return t.abrupt("return", null);

                  case 12:
                  case "end":
                    return t.stop();
                }
            }, a);
        }))();
    },
    getAdvList: function() {
        var e = this;
        return a(t().mark(function a() {
            var n;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return t.prev = 0, t.next = 3, o.get("/merchant/merchant/params");

                  case 3:
                    200 == (n = t.sent).code ? (e.setData({
                        swiperBck: n.data.advList
                    }), r.globalData.nameBindStatus = n.data.nameBindStatus) : i.info("获取单位参数失败：" + n.msg), 
                    t.next = 10;
                    break;

                  case 7:
                    t.prev = 7, t.t0 = t.catch(0), i.warn("获取单位参数异常: " + JSON.stringify(t.t0));

                  case 10:
                    return t.prev = 10, t.finish(10);

                  case 12:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 0, 7, 10, 12 ] ]);
        }))();
    },
    onOAuth: function(e) {
        if (i.info("onOAuth: " + JSON.stringify(e)), !this.data.isLogin) {
            var t = e.detail;
            t.login && this.setData({
                isLogin: !0
            }), this.setData({
                userInfo: t.user
            }), this.getAdvList();
            var a = r.globalData.deviceId, n = r.globalData.cardNum, o = r.globalData.deptId;
            a ? (r.globalData.deviceId = "", r.globalData.cardNum = "", r.globalData.deptId = "", 
            this.handleDevice(a)) : n ? (r.globalData.deviceId = "", r.globalData.cardNum = "", 
            r.globalData.deptId = "", wx.navigateTo({
                url: "../card/card?cardNum=".concat(n)
            })) : o && (r.globalData.deviceId = "", r.globalData.cardNum = "", r.globalData.deptId = "", 
            this.handleDept(o));
        }
    }
});