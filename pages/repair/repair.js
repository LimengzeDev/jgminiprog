var e = require("../../@babel/runtime/helpers/toConsumableArray"), t = require("../../@babel/runtime/helpers/regeneratorRuntime"), a = require("../../@babel/runtime/helpers/asyncToGenerator"), r = getApp(), i = require("../../utils/request.js"), s = require("../../utils/util.js");

Page({
    data: {
        imgs: [],
        offline: !1,
        activeTabId: null,
        isLoding: !1,
        indicatorWidth: 0,
        tabitemRepair: {},
        tabitemRepairLog: {},
        terminalId: "",
        terminalTips: "",
        phoneTips: "",
        contentTips: "",
        faultTypeTips: "",
        deviceAddressTips: "",
        faultTypeData: [],
        selectedList: [],
        progress: 0,
        taskProgress: [],
        paths: [],
        deviceId: "",
        devId: "",
        devNo: "",
        faultProblem: "",
        deviceAddress: "",
        orderCode: "",
        repairList: [],
        repairPages: [],
        operatorPhone: "",
        repairListPage: {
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
        t.animation = wx.createAnimation(), e.select("#tabitemRepair").boundingClientRect(function(e) {
            t.setData({
                tabitemRepair: e
            });
        }), e.select("#tabitemRepairLog").boundingClientRect(function(e) {
            t.setData({
                tabitemRepairLog: e
            });
        }), e.exec(), this.loadData(), this.setActiveTab("tabitemRepair");
    },
    setOffline: function(e) {
        this.setData({
            offline: e
        });
    },
    loadData: function() {
        var e = this;
        return a(t().mark(function a() {
            var r, i;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return "tabitemRepair" != e.data.activeTabId && null != e.data.activeTabId || e.getFaultTypeData(), 
                    t.next = 3, e.getFilterData();

                  case 3:
                    r = t.sent, i = r.map(function(e) {
                        return e.selected = !0, e.scanSelected = !0, e;
                    }), e.setData({
                        "repairListPage.operators": i,
                        "repairListPage.isSelectAll": !0
                    });

                  case 6:
                  case "end":
                    return t.stop();
                }
            }, a);
        }))();
    },
    getFilterData: function() {
        return a(t().mark(function e() {
            var a;
            return t().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: "加载中..."
                    }), e.prev = 1, e.next = 4, i.get("/member/member/filterData");

                  case 4:
                    if (a = e.sent, wx.hideLoading(), 200 != a.code) {
                        e.next = 10;
                        break;
                    }
                    return e.abrupt("return", a.data);

                  case 10:
                    wx.showToast({
                        title: a.msg || "过滤数据加载失败",
                        icon: "none"
                    });

                  case 11:
                    e.next = 17;
                    break;

                  case 13:
                    e.prev = 13, e.t0 = e.catch(1), wx.hideLoading(), wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 17:
                    return e.prev = 17, e.finish(17);

                  case 19:
                    return e.abrupt("return", {});

                  case 20:
                  case "end":
                    return e.stop();
                }
            }, e, null, [ [ 1, 13, 17, 19 ] ]);
        }))();
    },
    tabChange: function(e) {
        var r = this;
        return a(t().mark(function a() {
            var i;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    i = e.detail.currentItemId, t.t0 = i, t.next = "tabitemRepair" === t.t0 ? 4 : "tabitemRepairLog" === t.t0 ? 5 : 9;
                    break;

                  case 4:
                    return t.abrupt("break", 10);

                  case 5:
                    if (0 != r.data.repairList.length) {
                        t.next = 8;
                        break;
                    }
                    return t.next = 8, r.queryRepairLog(1, !0);

                  case 8:
                  case 9:
                    return t.abrupt("break", 10);

                  case 10:
                    r.setActiveTab(i);

                  case 11:
                  case "end":
                    return t.stop();
                }
            }, a);
        }))();
    },
    queryRepairLog: function(e, r) {
        var s = this;
        return a(t().mark(function a() {
            var n, o, c, u;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (s.setData({
                        isLoding: !0
                    }), !s.data.repairPages.find(function(t) {
                        return t == e;
                    }) || r) {
                        t.next = 5;
                        break;
                    }
                    return console.log("该页码已经存在：" + e), t.abrupt("return");

                  case 5:
                    return wx.showLoading({
                        title: "加载中..."
                    }), n = {
                        pageNum: e,
                        pageSize: 10,
                        deptId: s.data.repairListPage.isSelectedAll ? "" : s.data.repairListPage.deptId
                    }, t.prev = 7, t.next = 10, i.get("/device/deviceRepair/list", n);

                  case 10:
                    if (o = t.sent, wx.hideLoading(), 200 != o.code) {
                        t.next = 22;
                        break;
                    }
                    if (o.rows) {
                        t.next = 15;
                        break;
                    }
                    return t.abrupt("return");

                  case 15:
                    o.rows.forEach(function(e) {
                        e.tab = "repair";
                    }), c = r ? o.rows : s.data.repairList.concat(o.rows), (u = r ? [] : s.data.repairPages).push(e), 
                    s.setData({
                        repairList: c,
                        "repairListPage.total": Math.ceil(o.total / n.pageSize),
                        "repairListPage.curr": e,
                        offline: !1,
                        first: !1,
                        repairPages: u
                    }), t.next = 23;
                    break;

                  case 22:
                    wx.showToast({
                        title: o.msg || "消费数据加载失败",
                        icon: "none"
                    });

                  case 23:
                    t.next = 29;
                    break;

                  case 25:
                    t.prev = 25, t.t0 = t.catch(7), wx.hideLoading(), wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 29:
                    return t.prev = 29, s.setData({
                        isLoding: !1
                    }), t.finish(29);

                  case 32:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 7, 25, 29, 32 ] ]);
        }))();
    },
    tabclick: function(e) {
        var t = e.target.id;
        this.setActiveTab(t);
    },
    showRepairOperator: function() {
        this.setData({
            "repairListPage.selecting": !0
        });
    },
    setActiveTab: function(e) {
        var t = this.data[e];
        t && (this.animation.width(t.width).translate(t.left, 0), this.setData({
            activeTabId: e,
            indicatorAnim: this.animation.step().export()
        }));
    },
    scanQrcode: function() {
        var e = this;
        wx.scanCode({
            onlyFromCamera: !0,
            success: function(t) {
                var a = s.getUrlParam(t.result, "n");
                e.setData({
                    devNo: a
                }), e.setTerminal({
                    detail: {
                        value: a
                    }
                });
            }
        });
    },
    setTerminal: function(e) {
        var t = e.detail.value, a = "";
        /^[A-Za-z0-9]*$/.test(t) || (a = "输入的内容不能有空格或特殊字符"), this.setData({
            terminalId: t,
            devNo: t,
            terminalTips: a
        });
    },
    setContent: function(e) {
        var t = e.detail.value;
        this.setData({
            faultProblem: t
        });
    },
    setContact: function(e) {
        var t = e.detail.value.trim(), a = t ? "" : "联系方式不能为空";
        this.setData({
            mobile: t,
            phoneTips: a
        });
    },
    setOrderCode: function(e) {
        var t = e.detail.value.trim();
        this.setData({
            orderCode: t
        });
    },
    setDeviceAddress: function(e) {
        var t = e.detail.value.trim(), a = t ? "" : "设备位置不能为空";
        this.setData({
            deviceAddress: t,
            deviceAddressTips: a
        });
    },
    chooseImg: function() {
        var r = this;
        return a(t().mark(function a() {
            var i, s, n, o, c;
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
                    i = a.sent, s = i.tempFilePaths, n = !1, o = t().mark(function e(a) {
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
                                }), n = !0, e.abrupt("return", "break");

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
                    n || (console.log(!1), r.setData({
                        imgs: [].concat(e(r.data.imgs), e(i.tempFilePaths))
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
    selectedList: function(e) {
        this.setData({
            selectedList: e.detail.value
        });
    },
    getFaultTypeData: function() {
        var e = this;
        return a(t().mark(function a() {
            var s;
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return t.prev = 0, t.next = 3, i.get("/system/dict/data/type/fault_type");

                  case 3:
                    200 == (s = t.sent).code ? e.setData({
                        faultTypeData: s.data,
                        operatorPhone: r.globalData.userInfo.operatorPhone
                    }) : wx.showToast({
                        title: s.msg || "报修类型加载失败",
                        icon: "none"
                    }), t.next = 10;
                    break;

                  case 7:
                    t.prev = 7, t.t0 = t.catch(0), wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 10:
                    return t.prev = 10, t.finish(10);

                  case 12:
                    return t.abrupt("return", {});

                  case 13:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 0, 7, 10, 12 ] ]);
        }))();
    },
    submit: function() {
        var t = this;
        if (this.data.terminalId) if (this.data.mobile && this.data.mobile.trim()) if (this.data.selectedList.length <= 0) this.setData({
            faultTypeTips: "请至少勾选一项"
        }); else if (this.data.imgs.length > 0) {
            wx.showLoading({
                title: "正在上传图片",
                mask: !0
            });
            var a = [];
            this.data.imgs.map(function(i, s) {
                a[s] = wx.uploadFile({
                    url: r.globalData.host + "/common/upload",
                    filePath: i,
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
                    }), t.prev = 4, t.next = 7, i.jsonPost("/device/deviceRepair", {
                        devNo: e.data.devNo,
                        devId: e.data.deviceId,
                        faultProblem: e.data.faultProblem,
                        images: e.data.paths.join(","),
                        mobile: e.data.mobile.trim(),
                        deviceAddress: e.data.deviceAddress,
                        orderCode: e.data.orderCode,
                        faultType: e.data.selectedList.join(","),
                        deptId: r.globalData.userInfo.deptId,
                        memId: r.globalData.userInfo.memId
                    });

                  case 7:
                    s = t.sent, wx.hideLoading(), 200 == s.code ? (wx.redirectTo({
                        url: "./success"
                    }), wx.requestSubscribeMessage({
                        tmplIds: [ "CuWWPS4pnc7PYICsyV7nKstL1bxXRrJLdmnO8yvQHC4" ],
                        success: function(e) {}
                    })) : (e.setData({
                        paths: []
                    }), wx.showToast({
                        title: s.msg || "提交失败"
                    })), t.next = 15;
                    break;

                  case 12:
                    t.prev = 12, t.t0 = t.catch(4), wx.redirectTo({
                        url: "../index/index?hitMsg=网络异常"
                    });

                  case 15:
                    return t.prev = 15, t.finish(15);

                  case 17:
                  case "end":
                    return t.stop();
                }
            }, a, null, [ [ 4, 12, 15, 17 ] ]);
        }))();
    },
    reload: function() {
        this.loadData();
    },
    toIndex: function() {
        this.setActiveTab("tabitemRepair");
    },
    repairListToBtom: function() {
        var e = this.data.repairListPage, t = e.curr;
        t < e.total && 0 == this.data.isLoding && this.queryRepairLog(++t, !1);
    },
    repairFilterCommit: function() {
        var e = this;
        return a(t().mark(function a() {
            return t().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return e.setData({
                        "repairListPage.selecting": !1
                    }), t.next = 3, e.queryRepairLog(1, !0);

                  case 3:
                  case "end":
                    return t.stop();
                }
            }, a);
        }))();
    }
});