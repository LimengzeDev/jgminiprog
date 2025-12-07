var e, t = require("../../@babel/runtime/helpers/regeneratorRuntime"), a = require("../../@babel/runtime/helpers/asyncToGenerator"), n = getApp(), i = require("../../utils/request.js");

require("../../utils/util.js");

Page({
    data: {
        userInfo: {},
        device: {},
        payList: [],
        outputList: [],
        wallet: {},
        product: {},
        walletAvailble: !0,
        selectItem: void 0,
        selectOutputItem: void 0,
        payBtnStr: "立即支付",
        payChannel: 1,
        offline: !1,
        isLogin: !1,
        inputMoney: "",
        moneyTips: "请选择消费金额"
    },
    onLoad: (e = a(t().mark(function e(a) {
        var n, s;
        return t().wrap(function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                return n = getApp(), this.setData({
                    userInfo: n.globalData.userInfo
                }), wx.showLoading({
                    title: "加载中..."
                }), e.prev = 3, e.next = 6, i.get("/device/device/detail", {
                    deviceId: a.deviceId
                });

              case 6:
                s = e.sent, wx.hideLoading(), 200 == s.code ? (getApp(), this.setData({
                    wallet: s.wallet,
                    payList: s.payList,
                    outputList: s.outputList,
                    product: s.product,
                    device: s.data
                })) : wx.redirectTo({
                    url: "../index/index?hitMsg=" + s.msg
                }), e.next = 16;
                break;

              case 11:
                e.prev = 11, e.t0 = e.catch(3), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(e.t0)), 
                wx.redirectTo({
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
    moneySelectChange: function(e) {
        var t = e.currentTarget.dataset.item, a = "", n = t.money;
        -1 == n && (n = this.data.inputMoney), a = 1 == this.data.payChannel && n > this.data.wallet.balance - this.data.wallet.frozeMoney ? "余额不足，前往充值" : "立即支付", 
        this.setData({
            selectItem: t,
            payBtnStr: a,
            walletAvailble: !0
        }), t.money > 0 && this.setData({
            inputMoney: t.money,
            moneyTips: "实际下发金额：" + (t.money + t.giftMoney)
        });
    },
    outputSelectChange: function(e) {
        var t = e.currentTarget.dataset.item;
        this.setData({
            selectOutputItem: t
        });
    },
    moneyInputChange: function(e) {
        var t = e.detail.value, a = t ? "" : "金额不能为空";
        if (/^[0-9\.]+$/.test(t) || (a = "只能输入数字"), a) this.setData({
            inputMoney: e.detail.value,
            moneyTips: a
        }); else {
            for (var n = 0, i = 0; i < this.data.payList.length; i++) this.data.payList[i].money > 0 && this.data.payList[i].money - Number(t) < 1e-5 && n - this.data.payList[i].giftMoney < 1e-5 && (n = this.data.payList[i].giftMoney);
            this.setData({
                inputMoney: t,
                moneyTips: "实际下发金额：" + (Number(t) + n)
            }), 1 == this.data.payChannel && t > this.data.wallet.balance - this.data.wallet.frozeMoney && (payBtnStr = "余额不足，前往充值");
        }
    },
    payTypeSelect: function(e) {
        this.setData({
            payChannel: e.currentTarget.dataset.type
        });
        var t = "";
        if (1 == this.data.payChannel) {
            var a = this.data.selectItem.money;
            -1 == a && (a = this.data.inputMoney), t = a > this.data.wallet.balance - this.data.wallet.frozeMoney ? "余额不足，前往充值" : "立即支付";
        } else t = "立即支付";
        this.setData({
            payBtnStr: t
        });
    },
    payTap: function() {
        var e = this;
        return a(t().mark(function a() {
            var n, s, o, r, c;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if ("余额不足，前往充值" != e.data.payBtnStr) {
                        t.next = 3;
                        break;
                    }
                    return wx.navigateTo({
                        url: "../mine/mine"
                    }), t.abrupt("return");

                  case 3:
                    if (n = getApp(), Object.keys(n.globalData.userInfo), n.globalData.token) {
                        t.next = 8;
                        break;
                    }
                    return wx.showToast({
                        title: "用户未登录",
                        icon: "none"
                    }), t.abrupt("return");

                  case 8:
                    if (e.data.selectItem) {
                        t.next = 11;
                        break;
                    }
                    return wx.showToast({
                        title: "请选择金额",
                        icon: "none"
                    }), t.abrupt("return");

                  case 11:
                    if (!(e.data.outputList.length > 0) || e.data.selectOutputItem && 0 != e.data.selectOutputItem.enable) {
                        t.next = 14;
                        break;
                    }
                    return wx.showToast({
                        title: "请选择输出口",
                        icon: "none"
                    }), t.abrupt("return");

                  case 14:
                    if (-1 == (s = e.data.selectItem.money) && (s = e.data.inputMoney), e.setData({
                        paying: !0
                    }), wx.showLoading({
                        title: "支付中..."
                    }), t.prev = 18, 1 != e.data.payChannel) {
                        t.next = 28;
                        break;
                    }
                    return "/device/order/walletPay", t.next = 23, i.jsonPost("".concat("/device/order/walletPay"), {
                        optionsId: e.data.selectItem.id,
                        money: s,
                        outputIndex: e.data.selectOutputItem ? e.data.selectOutputItem.id : null,
                        deviceId: e.data.device.qrDeviceId
                    });

                  case 23:
                    o = t.sent, wx.hideLoading(), 200 == o.code ? wx.redirectTo({
                        url: "/pages/success/success?money=".concat(e.data.selectItem.money, "&keyword=支付")
                    }) : wx.showToast({
                        title: o.msg,
                        icon: "none",
                        duration: 1500
                    }), t.next = 44;
                    break;

                  case 28:
                    if (2 != e.data.payChannel) {
                        t.next = 38;
                        break;
                    }
                    return t.next = 31, e.createOrder();

                  case 31:
                    if (r = t.sent) {
                        t.next = 34;
                        break;
                    }
                    return t.abrupt("return");

                  case 34:
                    wx.hideLoading(), wx.requestPayment({
                        timeStamp: r.timeStamp,
                        nonceStr: r.nonceStr,
                        package: r.package,
                        signType: r.signType,
                        paySign: r.paySign,
                        success: function(e) {
                            wx.redirectTo({
                                url: "/pages/success/success?money=".concat(this.data.selectItem.money, "&keyword=充值")
                            });
                        },
                        fail: function(e) {
                            wx.hideLoading(), wx.showToast({
                                title: e,
                                duration: 1500
                            });
                        }
                    }), t.next = 44;
                    break;

                  case 38:
                    if (3 != e.data.payChannel) {
                        t.next = 44;
                        break;
                    }
                    return t.next = 41, i.jsonPost("/device/order/voucherPay", {
                        optionsId: e.data.selectItem.id,
                        money: s,
                        outputIndex: e.data.selectOutputItem ? e.data.selectOutputItem.id : null,
                        deviceId: e.data.device.deviceId,
                        voucherCode: e.data.voucherCode,
                        voucherSecrect: e.data.voucherSecrect
                    });

                  case 41:
                    c = t.sent, wx.hideLoading(), 200 == c.code ? wx.redirectTo({
                        url: "/pages/success/success?money=".concat(e.data.selectItem.money, "&keyword=消费")
                    }) : wx.showToast({
                        title: c.msg,
                        icon: "none",
                        duration: 3e3
                    });

                  case 44:
                    t.next = 50;
                    break;

                  case 46:
                    t.prev = 46, t.t0 = t.catch(18), console.log("异常信息: " + JSON.stringify(t.t0)), wx.showToast({
                        title: "网络异常",
                        icon: "none",
                        duration: 1500
                    });

                  case 50:
                    return t.prev = 50, e.data.selectItem.money = s, t.finish(50);

                  case 53:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 18, 46, 50, 53 ] ]);
        }))();
    },
    createOrder: function() {
        var e = this;
        return a(t().mark(function a() {
            var n, s, o;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: "提交中..."
                    }), n = "", t.prev = 2, s = getApp(), "/member/payorder/consume", t.next = 7, i.jsonPost("".concat("/member/payorder/consume"), {
                        optionsId: e.data.selectItem.id,
                        money: e.data.selectItem.money,
                        outputIndex: e.data.selectOutputItem ? e.data.selectOutputItem.id : null,
                        walletId: e.data.walletId,
                        openId: s.globalData.openid,
                        deviceId: e.data.device.qrDeviceId,
                        payType: "WX_LITE"
                    });

                  case 7:
                    if (o = t.sent, wx.hideLoading(), 200 != o.code) {
                        t.next = 13;
                        break;
                    }
                    return t.abrupt("return", o.data);

                  case 13:
                    return n = o.msg || "创建支付订单失败", t.abrupt("return", null);

                  case 15:
                    t.next = 22;
                    break;

                  case 17:
                    t.prev = 17, t.t0 = t.catch(2), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(t.t0)), 
                    n = "网络异常";

                  case 22:
                    return t.prev = 22, n && wx.showToast({
                        title: n,
                        icon: "none",
                        duration: 1500
                    }), t.finish(22);

                  case 25:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 2, 17, 22, 25 ] ]);
        }))();
    },
    setOffline: function(e) {
        this.setData({
            offline: e
        });
    },
    payHandle: function(e) {
        4 == e.code ? (n.globalData.sid = e.sid, this.payTap()) : 5 == e.code ? (n.globalData.sid = null, 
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
    }
});