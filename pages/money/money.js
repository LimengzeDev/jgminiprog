var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), a = require("../../utils/request.js");

require("../../utils/util.js"), require("../../utils/md5.js"), getApp();

Page({
    data: {
        walletId: "",
        wallet: {},
        selectItem: null,
        chargeList: [],
        offline: !1,
        inputMoney: "",
        moneyTips: "请选择充值金额"
    },
    onLoad: function(e) {
        if (e.record) {
            var t = JSON.parse(e.record || "{}");
            this.setData({
                wallet: t,
                walletId: t.walletId
            });
        } else e.walletId ? this.setData({
            walletId: e.walletId
        }) : (wx.showToast({
            title: "参数不足",
            icon: "none"
        }), setTimeout(function(e) {
            wx.navigateBack({
                delta: 1
            });
        }, 500));
        var n = this;
        wx.getNetworkType({
            success: function(t) {
                if ("none" === t.networkType) return wx.showToast({
                    title: a.error.serviceError,
                    icon: "none"
                }), void setTimeout(function(e) {
                    wx.navigateBack({
                        delta: 1
                    });
                }, 500);
                n.getChargeOptions(), e.record || n.getWalletInfo();
            }
        });
    },
    setOffline: function(e) {
        this.setData({
            offline: e
        });
    },
    getChargeOptions: function() {
        var n = this;
        return t(e().mark(function t() {
            var r;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: "加载中..."
                    }), e.prev = 1, e.next = 4, a.get("/member/wallet/chargeList", {
                        walletId: n.data.walletId
                    });

                  case 4:
                    r = e.sent, wx.hideLoading(), 200 == r.code ? n.setData({
                        chargeList: r.data
                    }) : (wx.showToast({
                        title: r.msg || "查询失败",
                        icon: "none"
                    }), setTimeout(function(e) {
                        wx.navigateBack({
                            delta: 1
                        });
                    }, 500)), e.next = 14;
                    break;

                  case 9:
                    e.prev = 9, e.t0 = e.catch(1), console.log("异常信息: " + JSON.stringify(e.t0)), wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    }), setTimeout(function(e) {
                        wx.navigateBack({
                            delta: 1
                        });
                    }, 500);

                  case 14:
                    return e.prev = 14, e.finish(14);

                  case 16:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 1, 9, 14, 16 ] ]);
        }))();
    },
    getWalletInfo: function() {
        var n = this;
        return t(e().mark(function t() {
            var r;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: "加载中..."
                    }), e.prev = 1, e.next = 4, a.get("/member/wallet/info", {
                        walletId: n.data.walletId
                    });

                  case 4:
                    r = e.sent, wx.hideLoading(), 200 == r.code ? n.setData({
                        wallet: r.data
                    }) : (wx.showToast({
                        title: r.msg || "查询失败",
                        icon: "none"
                    }), setTimeout(function(e) {
                        wx.navigateBack({
                            delta: 1
                        });
                    }, 500)), e.next = 14;
                    break;

                  case 9:
                    e.prev = 9, e.t0 = e.catch(1), console.log("异常信息: " + JSON.stringify(e.t0)), wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    }), setTimeout(function(e) {
                        wx.navigateBack({
                            delta: 1
                        });
                    }, 500);

                  case 14:
                    return e.prev = 14, e.finish(14);

                  case 16:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 1, 9, 14, 16 ] ]);
        }))();
    },
    moneySelectChange: function(e) {
        var t = e.currentTarget;
        console.log(e);
        var a = t.dataset.item;
        this.setData({
            selectItem: a
        }), a.money > 0 && this.setData({
            selectItem: a,
            inputMoney: a.money,
            moneyTips: "实际到账金额：" + (a.money + a.giftMoney)
        });
    },
    moneyChange: function(e) {
        var t = e.detail.value, a = t ? "" : "金额不能为空";
        if (/^[0-9\.]+$/.test(t) || (a = "只能输入数字"), a) this.setData({
            inputMoney: e.detail.value,
            moneyTips: a
        }); else {
            for (var n = 0, r = 0; r < this.data.chargeList.length; r++) this.data.chargeList[r].money > 0 && this.data.chargeList[r].money - Number(t) < 1e-5 && n - this.data.chargeList[r].giftMoney < 1e-5 && (n = this.data.chargeList[r].giftMoney);
            this.setData({
                inputMoney: t,
                moneyTips: "实际到账金额：" + (Number(t) + n)
            });
        }
    },
    chargeBtnHandle: function(a) {
        var n = this;
        return t(e().mark(function t() {
            var a, r;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (n.data.selectItem) {
                        e.next = 3;
                        break;
                    }
                    return wx.showToast({
                        title: "请选择充值金额",
                        icon: "none"
                    }), e.abrupt("return");

                  case 3:
                    return -1 == n.data.selectItem.money && (n.data.selectItem.money = n.data.inputMoney), 
                    e.next = 6, n.createOrder();

                  case 6:
                    if (a = e.sent) {
                        e.next = 9;
                        break;
                    }
                    return e.abrupt("return");

                  case 9:
                    r = n, wx.requestPayment({
                        timeStamp: a.timeStamp,
                        nonceStr: a.nonceStr,
                        package: a.package,
                        signType: a.signType,
                        paySign: a.paySign,
                        success: function(e) {
                            wx.redirectTo({
                                url: "/pages/success/success?money=".concat(r.data.selectItem.money, "&keyword=充值")
                            });
                        },
                        fail: function(e) {
                            wx.showToast({
                                title: e,
                                duration: 2e3
                            });
                        }
                    });

                  case 11:
                  case "end":
                    return e.stop();
                }
            }, t);
        }))();
    },
    createOrder: function() {
        var n = this;
        return t(e().mark(function t() {
            var r, o;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: "提交中..."
                    }), e.prev = 1, r = getApp(), "/member/payorder/charge", e.next = 6, a.jsonPost("".concat("/member/payorder/charge"), {
                        optionsId: n.data.selectItem.id,
                        money: n.data.selectItem.money,
                        walletId: n.data.walletId,
                        openId: r.globalData.openid,
                        payType: "WX_LITE"
                    });

                  case 6:
                    if (o = e.sent, wx.hideLoading(), 200 != o.code) {
                        e.next = 12;
                        break;
                    }
                    return e.abrupt("return", o.data);

                  case 12:
                    return wx.showToast({
                        title: o.msg || "创建支付订单失败",
                        icon: "none",
                        duration: 3e3
                    }), e.abrupt("return", null);

                  case 14:
                    e.next = 20;
                    break;

                  case 16:
                    e.prev = 16, e.t0 = e.catch(1), console.log("异常信息: " + JSON.stringify(e.t0)), wx.showToast({
                        title: "网络异常",
                        icon: "none",
                        duration: 3e3
                    });

                  case 20:
                    return e.prev = 20, e.finish(20);

                  case 22:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 1, 16, 20, 22 ] ]);
        }))();
    },
    reload: function() {
        that.getChargeOptions(), that.getWalletInfo();
    },
    onOAuth: function(e) {
        getApp().globalData.token ? this.setOffline(!1) : this.setOffline(!0);
    }
});