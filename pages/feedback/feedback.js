var e = require("../../@babel/runtime/helpers/toConsumableArray"), t = require("../../@babel/runtime/helpers/regeneratorRuntime"), a = require("../../@babel/runtime/helpers/asyncToGenerator"), r = getApp(), n = require("../../utils/request.js"), s = require("../../utils/util.js");

Page({
    data: {
        imgs: [],
        terminalId: "",
        terminalTips: "",
        content: "",
        contact: "",
        orderCode: "",
        contentTips: "",
        phoneTips: "",
        progress: 0,
        taskProgress: [],
        paths: [],
        indicatorWidth: 0,
        activeTabId: null,
        tabitemfeedback: {},
        tabitemfeedbackLog: {},
        userInfo: {},
        feedbackList: [],
        feedbackPage: [],
        operatorPhone: "",
        feedbackListPage: {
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
            orderCode: e.orderCode,
            terminalId: e.devNo,
            operatorPhone: r.globalData.userInfo.operatorPhone
        });
    },
    onReady: function() {
        var e = wx.createSelectorQuery().in(this), t = this;
        t.animation = wx.createAnimation(), e.select("#tabitemfeedback").boundingClientRect(function(e) {
            t.setData({
                tabitemCharge: e
            });
        }), e.select("#tabitemfeedbackLog").boundingClientRect(function(e) {
            t.setData({
                tabitemCharge: e
            });
        }), e.exec(), this.queryFeedback(this.data.feedbackListPage.curr, !0), this.setActiveTab("feedback");
    },
    loadData: function() {
        var e = this;
        return a(t().mark(function a() {
            var r, n;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return t.next = 2, e.queryFeedback(e.data.feedbackListPage.curr, !0);

                  case 2:
                    r = t.sent, n = r.map(function(e) {
                        return e.selected = !0, e.scanSelected = !0, e;
                    }), e.setData({
                        "feedbackListPage.operators": n,
                        "feedbackListPage.isSelectAll": !0
                    });

                  case 5:
                  case "end":
                    return t.stop();
                }
            }, a);
        }))();
    },
    scanQrcode: function() {
        var e = this;
        wx.scanCode({
            onlyFromCamera: !0,
            success: function(t) {
                var a = s.getUrlParam(t.result, "d"), r = (s.getUrlParam(t.result, "c"), s.getUrlParam(t.result, "n"));
                s.getUrlParam(t.result, "m");
                e.setTerminal({
                    detail: {
                        value: r || a
                    }
                });
            }
        });
    },
    setTerminal: function(e) {
        var t = e.detail.value, a = "";
        /^[A-Za-z0-9]*$/.test(t) || (a = "输入的内容不能有空格或特殊字符"), this.setData({
            terminalId: t,
            terminalTips: a
        });
    },
    setContent: function(e) {
        var t = e.detail.value, a = t ? "" : "反馈内容不能为空";
        this.setData({
            content: t,
            contentTips: a
        });
    },
    setContact: function(e) {
        var t = e.detail.value.trim(), a = t ? "" : "联系方式不能为空";
        this.setData({
            contact: t,
            phoneTips: a
        });
    },
    setOrderCode: function(e) {
        var t = e.detail.value.trim();
        this.setData({
            orderCode: t,
            phoneTips: phoneTips
        });
    },
    chooseImg: function() {
        var r = this;
        return a(t().mark(function a() {
            var n, s, i, o, c;
            return t().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    return a.prev = 0, a.next = 3, new Promise(function(e, t) {
                        wx.chooseImage({
                            count: 3 - r.data.imgs.length,
                            success: function(t) {
                                return e(t);
                            },
                            fail: function(e) {
                                return t(e);
                            }
                        });
                    });

                  case 3:
                    n = a.sent, s = n.tempFilePaths, i = !1, o = t().mark(function e(a) {
                        var r;
                        return t().wrap(function(e) {
                            for (;;) switch (e.prev = e.next) {
                              case 0:
                                return e.next = 2, new Promise(function(e, t) {
                                    wx.getFileInfo({
                                        filePath: s[a],
                                        success: function(t) {
                                            return e(t);
                                        },
                                        fail: function(t) {
                                            return e({
                                                size: 0
                                            });
                                        }
                                    });
                                });

                              case 2:
                                if (r = e.sent, !(r.size > 1048576)) {
                                    e.next = 8;
                                    break;
                                }
                                return wx.showToast({
                                    title: "第" + (a + 1) + "张图片过大，请选择小于1MB的图片",
                                    icon: "none"
                                }), i = !0, e.abrupt("return", "break");

                              case 8:
                              case "end":
                                return e.stop();
                            }
                        }, e);
                    }), c = 0;

                  case 8:
                    if (!(c < s.length)) {
                        a.next = 16;
                        break;
                    }
                    return a.delegateYield(o(c), "t0", 10);

                  case 10:
                    if ("break" !== a.t0) {
                        a.next = 13;
                        break;
                    }
                    return a.abrupt("break", 16);

                  case 13:
                    c++, a.next = 8;
                    break;

                  case 16:
                    i || (console.log(!1), r.setData({
                        imgs: [].concat(e(r.data.imgs), e(n.tempFilePaths))
                    })), a.next = 22;
                    break;

                  case 19:
                    a.prev = 19, a.t1 = a.catch(0), console.error(a.t1);

                  case 22:
                  case "end":
                    return a.stop();
                }
            }, a, null, [ [ 0, 19 ] ]);
        }))();
    },
    deleteImg: function(e) {
        var t = e.currentTarget.dataset.index, a = this.data.imgs;
        a.splice(t, 1), this.setData({
            imgs: a
        });
    },
    submit: function() {
        var t = this;
        if (this.data.terminalId) if (this.data.contact && this.data.contact.trim()) if (this.data.content) if (this.data.imgs.length > 0) {
            wx.showLoading({
                title: "正在上传图片",
                mask: !0
            });
            var a = [];
            this.data.imgs.map(function(n, s) {
                a[s] = wx.uploadFile({
                    url: r.globalData.host + "/common/upload",
                    filePath: n,
                    name: "file",
                    header: {
                        token: r.globalData.token
                    },
                    success: function(a) {
                        var r = JSON.parse(a.data);
                        200 == r.code && (t.setData({
                            paths: [].concat(e(t.data.paths), [ r.url ])
                        }), t.submitForm());
                    }
                }), a[s].onProgressUpdate(function(e) {
                    t.data.taskProgress[s] = e.progress, t.computeProgress();
                });
            });
        } else this.submitForm(); else this.setData({
            contentTips: "反馈内容不能为空"
        }); else this.setData({
            phoneTips: "联系方式不能为空"
        }); else this.setData({
            terminalTips: "设备终端ID不能为空"
        });
    },
    computeProgress: function() {
        var e = this.data.taskProgress.length ? this.data.taskProgress.reduce(function(e, t) {
            return e + t;
        }, 0) / this.data.taskProgress.length : 0;
        this.setData({
            progress: e
        });
    },
    submitForm: function() {
        var e = this;
        return a(t().mark(function a() {
            var s;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (!e.data.imgs.length || 100 === e.data.progress && e.data.paths.length === e.data.imgs.length) {
                        t.next = 2;
                        break;
                    }
                    return t.abrupt("return");

                  case 2:
                    return wx.showLoading({
                        title: "正在提交数据"
                    }), e.setData({
                        progress: 0
                    }), console.log("this.data.orderCode.trim():" + e.data.orderCode.trim()), t.prev = 5, 
                    t.next = 8, n.jsonPost("/member/feedback/commit", {
                        devNo: e.data.terminalId,
                        content: e.data.content,
                        images: e.data.paths.join(","),
                        contact: e.data.contact.trim(),
                        orderCode: e.data.orderCode.trim(),
                        appId: r.globalData.appId
                    });

                  case 8:
                    s = t.sent, wx.hideLoading(), 200 == s.code ? (wx.redirectTo({
                        url: "./success"
                    }), wx.requestSubscribeMessage({
                        tmplIds: [ "CuWWPS4pnc7PYICsyV7nKstL1bxXRrJLdmnO8yvQHC4" ],
                        success: function(e) {}
                    })) : (e.setData({
                        paths: []
                    }), wx.showToast({
                        title: s.msg || "提交失败"
                    })), t.next = 17;
                    break;

                  case 13:
                    t.prev = 13, t.t0 = t.catch(5), console.log("异常信息: " + JSON.stringify(t.t0)), wx.redirectTo({
                        url: "../index/index?hitMsg=网络异常"
                    });

                  case 17:
                    return t.prev = 17, t.finish(17);

                  case 19:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 5, 13, 17, 19 ] ]);
        }))();
    },
    onOAuth: function(e) {
        this.data.isLogin || e.detail.login && this.setData({
            isLogin: !0
        });
    },
    tabclick: function(e) {
        var t = e.target.id;
        this.setActiveTab(t);
    },
    tabChange: function(e) {
        var r = this;
        return a(t().mark(function a() {
            var n;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    n = e.detail.currentItemId, console.log("currentTab=" + n), "feedbackLog" === n && 0 == r.data.feedbackList.length && r.queryFeedback(1, !0), 
                    r.setActiveTab(n);

                  case 4:
                  case "end":
                    return t.stop();
                }
            }, a);
        }))();
    },
    setActiveTab: function(e) {
        var t = this.data[e];
        t && (this.animation.width(t.width).translate(t.left, 0), this.setData({
            activeTabId: e,
            indicatorAnim: this.animation.step().export()
        }));
    },
    queryFeedback: function(e, r) {
        var s = this;
        return a(t().mark(function a() {
            var i, o, c, u;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (s.setData({
                        isLoding: !0
                    }), !(s.data.feedbackPage.length > 0)) {
                        t.next = 6;
                        break;
                    }
                    if (!s.data.feedbackPages.find(function(t) {
                        return t == e;
                    }) || r) {
                        t.next = 6;
                        break;
                    }
                    return console.log("该页码已经存在：" + e), t.abrupt("return");

                  case 6:
                    return wx.showLoading({
                        title: "加载中..."
                    }), s.getUserStore(), i = {
                        pageNum: e,
                        pageSize: 10,
                        memId: s.data.userInfo.user.memId
                    }, t.prev = 9, t.next = 12, n.get("/member/feedback/list", i);

                  case 12:
                    o = t.sent, wx.hideLoading(), 200 == o.code ? (o.rows.forEach(function(e) {
                        e.tab = "feedbackLog";
                    }), c = r ? o.rows : s.data.feedbackList.concat(o.rows), (u = r ? [] : s.data.feedbackPages).push(e), 
                    s.setData({
                        feedbackList: c,
                        "feedbackListPage.total": Math.ceil(o.total / i.pageSize),
                        "feedbackListPage.curr": e,
                        offline: !1,
                        first: !1,
                        feedbackPages: u
                    })) : wx.showToast({
                        title: o.msg || "反馈数据加载失败",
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
                    return t.prev = 22, s.setData({
                        isLoding: !1
                    }), t.finish(22);

                  case 25:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 9, 17, 22, 25 ] ]);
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