var e, t, a = require("../../@babel/runtime/helpers/regeneratorRuntime"), r = require("../../@babel/runtime/helpers/asyncToGenerator"), n = require("../../@babel/runtime/helpers/defineProperty"), i = getApp(), s = (require("../../utils/util.js"), 
require("../../utils/request.js"));

Page({
    data: (e = {
        cardNum: "",
        userCard: "",
        cardTips: "",
        realName: "",
        realNameTips: "",
        index: -1,
        deptIndex: -1,
        groupsIndex: -1
    }, n(e, "index", -1), n(e, "cardList", []), n(e, "deptList", []), n(e, "groupList", []), 
    n(e, "confirmVisible", !1), n(e, "cardBinded", !1), n(e, "bindType", 1), n(e, "bindTypeList", [ {
        value: 1,
        name: "卡号    "
    } ]), e),
    updataRadio: function(e) {
        console.log(JSON.stringify(e)), this.setData({
            bindType: e.detail.value
        });
    },
    bindPickerChange: function(e) {
        this.setData({
            index: parseInt(e.detail.value)
        });
    },
    deptPickerChange: function(e) {
        this.setData({
            deptIndex: parseInt(e.detail.value)
        });
    },
    groupsPickerChange: function(e) {
        this.setData({
            groupsIndex: parseInt(e.detail.value)
        });
    },
    onLoad: function(e) {
        var t = e.cardNum;
        this.setData({
            cardNum: t
        }), "1" === i.globalData.nameBindStatus && this.setData({
            bindTypeList: [ {
                value: 1,
                name: "卡号    ",
                checked: "true"
            }, {
                value: 2,
                name: "会员/学生姓名"
            } ]
        }), this.queryCard(t);
    },
    scanQrcode: function() {
        var e = this;
        wx.scanCode({
            onlyFromCamera: !0,
            success: function(t) {
                console.log(t.result);
                var a = t.result.split("=")[1];
                e.setData({
                    cardNum: a
                }), e.queryCard(a);
            }
        });
    },
    queryCard: function(e) {
        var t = this;
        return r(a().mark(function r() {
            var n, i, d;
            return a().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    if (e) {
                        a.next = 3;
                        break;
                    }
                    return t.setData({
                        cardTips: "请输入卡号"
                    }), a.abrupt("return");

                  case 3:
                    return wx.showLoading({
                        title: "加载中..."
                    }), n = "", a.prev = 5, a.next = 8, s.get("/member/card/bindQuery", {
                        cardNum: e
                    });

                  case 8:
                    i = a.sent, wx.hideLoading(), 200 == i.code ? (d = 0, i.data.length > 1 && (d = -1), 
                    t.setData({
                        index: d,
                        cardTips: "",
                        cardList: i.data
                    })) : 3 == i.code ? (t.setData({
                        bindType: 2,
                        userCard: e
                    }), t.queryReadName("", e)) : t.resetData(i.msg), a.next = 19;
                    break;

                  case 13:
                    a.prev = 13, a.t0 = a.catch(5), wx.hideLoading(), console.log("异常信息: " + JSON.stringify(a.t0)), 
                    n = "网络异常", t.resetData("网络异常");

                  case 19:
                    return a.prev = 19, n && wx.showToast({
                        title: n,
                        icon: "none"
                    }), a.finish(19);

                  case 22:
                  case "end":
                    return a.stop();
                }
            }, r, null, [ [ 5, 13, 19, 22 ] ]);
        }))();
    },
    resetData: function(e) {
        this.setData(n({
            index: -1,
            cardTips: "",
            cardList: []
        }, "cardTips", e));
    },
    cancelBind: function() {
        this.setData({
            confirmVisible: !1
        });
    },
    confirmBind: function() {
        if (1 == this.data.bindType) {
            if (-1 == this.data.index) return void wx.showToast({
                title: this.data.cardList.length > 0 ? "请选择单位名称" : "请核对卡号信息",
                icon: "none"
            });
            this.setData({
                confirmVisible: !0
            });
        } else {
            if (-1 == this.data.deptIndex) return void wx.showToast({
                title: "请选择单位/学校名称",
                icon: "none"
            });
            if (!this.data.realName && !this.data.userCard) return void wx.showToast({
                title: "请输入姓名和卡号不能同时为空",
                icon: "none"
            });
            this.bindCard();
        }
    },
    bindCard: function() {
        var e = this;
        return r(a().mark(function t() {
            var r, n;
            return a().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (e.setData({
                        confirmVisible: !1
                    }), wx.showLoading({
                        title: "提交中..."
                    }), r = "", t.prev = 3, n = null, 1 != e.data.bindType) {
                        t.next = 11;
                        break;
                    }
                    return t.next = 8, s.jsonPost("/member/card/bindCommit", {
                        cardId: e.data.cardList[e.data.index].cardId,
                        cardMaxMoney: e.data.cardList[e.data.index].cardMaxMoney
                    });

                  case 8:
                    n = t.sent, t.next = 14;
                    break;

                  case 11:
                    return t.next = 13, s.jsonPost("/member/member/bindCommit", {
                        realName: e.data.realName,
                        cardSn: e.data.userCard,
                        deptId: e.data.deptList[e.data.deptIndex].deptId,
                        groups: -1 == e.data.groupsIndex ? "" : e.data.groupList[e.data.groupsIndex].groupName
                    });

                  case 13:
                    n = t.sent;

                  case 14:
                    200 == n.code ? (r = "添加成功", setTimeout(function() {
                        wx.redirectTo({
                            url: "/pages/card/card"
                        });
                    }, 1500)) : r = n.msg || "添加失败", t.next = 21;
                    break;

                  case 17:
                    t.prev = 17, t.t0 = t.catch(3), console.log("异常信息: " + JSON.stringify(t.t0)), r = "网络异常";

                  case 21:
                    return t.prev = 21, wx.hideLoading(), r && wx.showToast({
                        title: r,
                        icon: "none"
                    }), t.finish(21);

                  case 25:
                  case "end":
                    return t.stop();
                }
            }, t, null, [ [ 3, 17, 21, 25 ] ]);
        }))();
    },
    cardNumChange: function(e) {
        var a = this;
        t && clearTimeout(t), t = setTimeout(function() {
            var t = e.detail.value, r = t ? "" : "卡片编号不能为空";
            if (!/^[0-9]+$/.test(t)) return r = "输入的内容只能为数字", void a.resetData(r);
            a.queryCard(t);
        }, 800);
    },
    realNameChange: function(e) {
        this.setData({
            realName: e.detail.value
        });
        var a = this;
        t && clearTimeout(t), t = setTimeout(function() {
            var t = e.detail.value, r = t ? "" : "会员/学生姓名不能为空";
            r ? a.setData({
                realNameTips: r
            }) : a.queryReadName(t, a.data.userCard);
        }, 800);
    },
    queryReadName: function(e, t) {
        var n = this;
        return r(a().mark(function r() {
            var i, d;
            return a().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    if (e || t) {
                        a.next = 3;
                        break;
                    }
                    return n.setData({
                        realNameTips: "请输入学生姓名"
                    }), a.abrupt("return");

                  case 3:
                    return wx.showLoading({
                        title: "加载中..."
                    }), i = "", a.prev = 5, a.next = 8, s.get("/member/member/bindQuery", {
                        realName: e,
                        cardSn: t
                    });

                  case 8:
                    d = a.sent, wx.hideLoading(), 200 == d.code ? n.setData({
                        deptList: d.deptList,
                        deptIndex: 1 == d.deptList.length ? 0 : -1,
                        groupList: d.groupList,
                        groupsIndex: 1 == d.groupList.length ? 0 : -1
                    }) : n.setData({
                        realNameTips: d.msg
                    }), a.next = 18;
                    break;

                  case 13:
                    a.prev = 13, a.t0 = a.catch(5), wx.hideLoading(), i = "网络异常", n.setData({
                        realNameTips: i
                    });

                  case 18:
                    return a.prev = 18, i && wx.showToast({
                        title: i,
                        icon: "none"
                    }), a.finish(18);

                  case 21:
                  case "end":
                    return a.stop();
                }
            }, r, null, [ [ 5, 13, 18, 21 ] ]);
        }))();
    }
});