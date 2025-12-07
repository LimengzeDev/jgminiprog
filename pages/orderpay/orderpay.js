var e, t = require("../../@babel/runtime/helpers/regeneratorRuntime"), r = require("../../@babel/runtime/helpers/asyncToGenerator"), a = getApp(), n = require("../../utils/request.js");

require("../../utils/util.js");

Page({
    data: {
        userInfo: {},
        device: {},
        wallet: {},
        product: {},
        walletAvailble: !0,
        selectItem: {},
        selectOutputItem: void 0,
        payBtnStr: "支付/开锁",
        payChannel: 1,
        offline: !1,
        isLogin: !1,
        totalMoney: 0,
        moneyTips: "请选择消费金额",
        orderList: []
    },
    onLoad: (e = r(t().mark(function e(r) {
        var a, s, o, i, c, d;
        return t().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return a = getApp(), this.setData({
                    userInfo: a.globalData.userInfo
                }), wx.showLoading({
                    title: "加载中..."
                }), e.prev = 3, e.next = 6, n.get("/device/device/orderInfo", {
                    deviceId: r.deviceId
                });

              case 6:
                if (s = e.sent, wx.hideLoading(), 200 == s.code) if (s.orderList && 0 != s.orderList.length) {
                    for (o = [], i = 0, c = 0; c < s.orderList.length; c++) d = {
                        orderId: s.orderList[c].orderId,
                        orderCode: s.orderList[c].orderCode,
                        money: s.orderList[c].money,
                        storeInfo: s.orderList[c].storeInfo,
                        cellId: s.orderList[c].cellId,
                        cellNo: s.orderList[c].cellNo,
                        pay: s.orderList[c].pay,
                        orderStatus: s.orderList[c].orderStatus,
                        orderStatusText: s.orderList[c].orderStatusText,
                        isSelected: !0
                    }, o.push(d), s.orderList[c].pay || (i += s.orderList[c].money);
                    getApp(), this.setData({
                        wallet: s.wallet,
                        orderList: o,
                        product: s.product,
                        device: s.data,
                        totalMoney: i
                    });
                } else wx.redirectTo({
                    url: "../index/index?hitMsg=无订单信息"
                }); else wx.redirectTo({
                    url: "../index/index?hitMsg=" + s.msg
                });
                e.next = 16;
                break;

              case 11:
                e.prev = 11, e.t0 = e.catch(3), wx.hideLoading(), console.log("异常信息: ", e.t0), wx.redirectTo({
                    url: "../index/index?hitMsg=网络异常"
                });

              case 16:
                return e.prev = 16, e.finish(16);

              case 18:
              case "end":
                return e.stop();
            }
        }, e, this, [ [ 3, 11, 16, 18 ] ]);
    })), function(t) {
        return e.apply(this, arguments);
    }),
    payTypeSelect: function(e) {
        var t = !1;
        for (var r in this.data.orderList) this.data.orderList[r].pay && (t = !0);
        this.setData({
            payChannel: e.currentTarget.dataset.type
        });
        var a = "";
        if (1 == this.data.payChannel) {
            var n = this.data.selectItem.money;
            -1 == n && (n = this.data.inputMoney), a = n > this.data.wallet.balance - this.data.wallet.frozeMoney && !t ? "余额不足，前往充值" : "支付/开锁";
        } else a = "支付/开锁";
        this.setData({
            payBtnStr: a
        });
    },
    payTap: function() {
        var e = this;
        return r(t().mark(function a() {
            var s, o, i, c, d, u, l, p, h, w;
            return t().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    if ("余额不足，前往充值" != e.data.payBtnStr) {
                        a.next = 3;
                        break;
                    }
                    return wx.navigateTo({
                        url: "../mine/mine"
                    }), a.abrupt("return");

                  case 3:
                    if (s = getApp(), Object.keys(s.globalData.userInfo), s.globalData.token) {
                        a.next = 8;
                        break;
                    }
                    return wx.showToast({
                        title: "用户未登录",
                        icon: "none"
                    }), a.abrupt("return");

                  case 8:
                    for (o = 0, i = "", c = [], d = [], u = 0; u < e.data.orderList.length; u++) e.data.orderList[u].isSelected && (e.data.orderList[u].pay ? c.push(e.data.orderList[u].orderId) : (o += e.data.orderList[u].money, 
                    d.push(e.data.orderList[u].orderId), i += e.data.orderList[u].orderId + ","));
                    if (0 != d.length || 0 != c.length) {
                        a.next = 16;
                        break;
                    }
                    return wx.showToast({
                        title: "请选择取件订单",
                        icon: "none"
                    }), a.abrupt("return");

                  case 16:
                    if (!(c.length > 0)) {
                        a.next = 24;
                        break;
                    }
                    return wx.showLoading({
                        title: "开锁中..."
                    }), "/device/device/lockOpen", a.next = 21, n.jsonPost("".concat("/device/device/lockOpen"), {
                        orderIdList: c
                    });

                  case 21:
                    l = a.sent, wx.hideLoading(), 200 == l.code ? 0 == d.length && wx.redirectTo({
                        url: "/pages/success/success?hideMoney=1&keyword=开锁"
                    }) : wx.showToast({
                        title: l.msg,
                        icon: "none",
                        duration: 1500
                    });

                  case 24:
                    if (0 != d.length) {
                        a.next = 26;
                        break;
                    }
                    return a.abrupt("return");

                  case 26:
                    if (e.setData({
                        paying: !0
                    }), wx.showLoading({
                        title: "支付中..."
                    }), a.prev = 28, 1 != e.data.payChannel) {
                        a.next = 38;
                        break;
                    }
                    return "/device/order/walletPay", a.next = 33, n.jsonPost("".concat("/device/order/walletPay"), {
                        optionsId: null,
                        money: o,
                        outputIndex: null,
                        orderParam: i,
                        deviceId: e.data.device.qrDeviceId
                    });

                  case 33:
                    p = a.sent, wx.hideLoading(), 200 == p.code ? wx.redirectTo({
                        url: "/pages/success/success?money=".concat(o, "&keyword=余额支付")
                    }) : wx.showToast({
                        title: p.msg,
                        icon: "none",
                        duration: 1500
                    }), a.next = 54;
                    break;

                  case 38:
                    if (2 != e.data.payChannel) {
                        a.next = 48;
                        break;
                    }
                    return a.next = 41, e.createOrder(i, o);

                  case 41:
                    if (h = a.sent) {
                        a.next = 44;
                        break;
                    }
                    return a.abrupt("return");

                  case 44:
                    wx.hideLoading(), wx.requestPayment({
                        timeStamp: h.timeStamp,
                        nonceStr: h.nonceStr,
                        package: h.package,
                        signType: h.signType,
                        paySign: h.paySign,
                        success: function(e) {
                            wx.redirectTo({
                                url: "/pages/success/success?money=".concat(o, "&keyword=微信支付")
                            });
                        },
                        fail: function(e) {
                            wx.hideLoading(), wx.showToast({
                                title: e,
                                duration: 1500
                            });
                        }
                    }), a.next = 54;
                    break;

                  case 48:
                    if (3 != e.data.payChannel) {
                        a.next = 54;
                        break;
                    }
                    return a.next = 51, n.jsonPost("/device/order/voucherPay", {
                        optionsId: null,
                        money: o,
                        outputIndex: null,
                        deviceId: e.data.device.deviceId,
                        voucherCode: e.data.voucherCode,
                        voucherSecrect: e.data.voucherSecrect,
                        orderParam: i
                    });

                  case 51:
                    w = a.sent, wx.hideLoading(), 200 == w.code ? wx.redirectTo({
                        url: "/pages/success/success?money=".concat(o, "&keyword=代金券支付成功")
                    }) : wx.showToast({
                        title: w.msg,
                        icon: "none",
                        duration: 3e3
                    });

                  case 54:
                    a.next = 60;
                    break;

                  case 56:
                    a.prev = 56, a.t0 = a.catch(28), console.log("异常信息: " + JSON.stringify(a.t0)), wx.showLoading({
                        title: "支付结果确认中，请等待"
                    }).then(function() {
                        var a = null, s = {
                            code: null,
                            payIdList: [],
                            msg: null
                        };
                        a = setInterval(r(t().mark(function r() {
                            return t().wrap(function(t) {
                                for (;;) switch (t.prev = t.next) {
                                  case 0:
                                    return t.next = 2, e.isFinishOrder(c, d);

                                  case 2:
                                    201 == (s = t.sent).code && (wx.hideLoading(), 1 == e.data.payChannel ? (clearInterval(a), 
                                    wx.redirectTo({
                                        url: "/pages/success/success?money=".concat(o, "&keyword=余额支付")
                                    })) : 2 == e.data.payChannel ? (clearInterval(a), wx.redirectTo({
                                        url: "/pages/success/success?money=".concat(o, "&keyword=微信支付")
                                    })) : 3 == e.data.payChannel && (clearInterval(a), wx.redirectTo({
                                        url: "/pages/success/success?money=".concat(o, "&keyword=代金券支付成功")
                                    })));

                                  case 4:
                                  case "end":
                                    return t.stop();
                                }
                            }, r);
                        })), 3e3), setTimeout(function() {
                            clearInterval(a), 202 == s.code ? (wx.hideLoading(), wx.showModal({
                                title: "抱歉",
                                content: "网络异常，请重试",
                                success: function(e) {
                                    return r(t().mark(function r() {
                                        var a;
                                        return t().wrap(function(t) {
                                            for (;;) switch (t.prev = t.next) {
                                              case 0:
                                                if (!e.confirm) {
                                                    t.next = 16;
                                                    break;
                                                }
                                                return t.prev = 1, wx.showLoading({
                                                    title: "开锁中..."
                                                }), "/device/device/lockOpen", t.next = 6, n.jsonPost("".concat("/device/device/lockOpen"), {
                                                    orderIdList: s.payIdList
                                                });

                                              case 6:
                                                a = t.sent, wx.hideLoading(), 200 == a.code ? wx.redirectTo({
                                                    url: "/pages/success/success?hideMoney=1&keyword=开锁"
                                                }) : wx.showToast({
                                                    title: a.msg,
                                                    icon: "none",
                                                    duration: 1500
                                                }), t.next = 14;
                                                break;

                                              case 11:
                                                t.prev = 11, t.t0 = t.catch(1), wx.redirectTo({
                                                    url: "/pages/success/success?hideMoney=1&keyword=开锁"
                                                });

                                              case 14:
                                                t.next = 17;
                                                break;

                                              case 16:
                                                e.cancel && wx.navigateBack({
                                                    delta: 1,
                                                    success: function(e) {},
                                                    fail: function(e) {}
                                                });

                                              case 17:
                                              case "end":
                                                return t.stop();
                                            }
                                        }, r, null, [ [ 1, 11 ] ]);
                                    }))();
                                }
                            })) : 203 == s.code && (wx.hideLoading(), wx.navigateBack({
                                delta: 1,
                                success: function(e) {},
                                fail: function(e) {}
                            }));
                        }, 3e4);
                    });

                  case 60:
                    return a.prev = 60, e.data.selectItem.money = o, a.finish(60);

                  case 63:
                  case "end":
                    return a.stop();
                }
            }, a, null, [ [ 28, 56, 60, 63 ] ]);
        }))();
    },
    createOrder: function(e, a) {
        var s = this;
        return r(t().mark(function r() {
            var o, i, c;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: "提交中..."
                    }), o = "", t.prev = 2, i = getApp(), "/member/payorder/consume", t.next = 7, n.jsonPost("".concat("/member/payorder/consume"), {
                        optionsId: null,
                        money: a,
                        outputIndex: null,
                        walletId: s.data.walletId,
                        openId: i.globalData.openid,
                        deviceId: s.data.device.qrDeviceId,
                        payType: "WX_LITE",
                        orderParam: e
                    });

                  case 7:
                    if (c = t.sent, wx.hideLoading(), 200 != c.code) {
                        t.next = 13;
                        break;
                    }
                    return t.abrupt("return", c.data);

                  case 13:
                    return o = c.msg || "创建支付订单失败", t.abrupt("return", null);

                  case 15:
                    t.next = 22;
                    break;

                  case 17:
                    t.prev = 17, t.t0 = t.catch(2), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(t.t0)), 
                    o = "网络异常";

                  case 22:
                    return t.prev = 22, o && wx.showToast({
                        title: o,
                        icon: "none",
                        duration: 1500
                    }), t.finish(22);

                  case 25:
                  case "end":
                    return t.stop();
                }
            }, r, null, [ [ 2, 17, 22, 25 ] ]);
        }))();
    },
    isFinishOrder: function(e, a) {
        return r(t().mark(function r() {
            var s, o, i;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return s = e.concat(a), "/member/cleaningorder/isFinishOrder", t.next = 4, n.jsonPost("".concat("/member/cleaningorder/isFinishOrder"), {
                        orderIdList: s
                    });

                  case 4:
                    return o = t.sent, i = {
                        code: o.data.code,
                        payIdList: o.data.data,
                        msg: o.data.msg
                    }, t.abrupt("return", i);

                  case 7:
                  case "end":
                    return t.stop();
                }
            }, r);
        }))();
    },
    setOffline: function(e) {
        this.setData({
            offline: e
        });
    },
    payHandle: function(e) {
        4 == e.code ? (a.globalData.sid = e.sid, this.payTap()) : 5 == e.code ? (a.globalData.sid = null, 
        wx.hideLoading(), this.setData({
            offline: !0
        })) : (this.setData({
            paying: !1,
            offline: !1
        }), wx.hideLoading(), e.data.success ? (this.setData({
            showActionDialog: !1
        }), wx.redirectTo({
            url: "/pages/success/success?money=".concat(this.data.payMoney / 100, "&keyword=支付")
        })) : 5 == e.data.error ? wx.showModal({
            title: "余额不足",
            content: "是否跳转到充值界面",
            success: function(e) {
                e.confirm && wx.navigateTo({
                    url: "../mine/mine"
                });
            }
        }) : 10 === e.data.error && wx.showToast({
            title: "设备网络异常，请稍后再试",
            icon: "none"
        }));
    },
    onOAuth: function(e) {
        this.data.isLogin || e.detail.login && this.setData({
            isLogin: !0
        });
    },
    itemSelected: function(e) {
        var t = e.currentTarget.dataset.index, r = this.data.orderList[t];
        r.isSelected = !r.isSelected, this.setData({
            orderList: this.data.orderList
        });
        for (var a = 0, n = 0; n < this.data.orderList.length; n++) this.data.orderList[n].isSelected && !this.data.orderList[n].pay && (a += this.data.orderList[n].money);
        this.setData({
            totalMoney: a
        });
    }
});