for (var e, a = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/defineProperty"), r = require("../../@babel/runtime/helpers/asyncToGenerator"), n = require("miniprogram-api-promise"), o = new (require("../../utils/log.js").Logs)(), s = require("../../utils/request.js"), i = getApp(), u = [], l = new Date().getFullYear(); l >= 2e3; l--) u.push(l);

Page({
    data: {
        isLogin: !1,
        isModify: !1,
        phoneValue: "",
        sexModuleShow: !1,
        sexVlaue: "男",
        sexAry: [ "男", "女", "未知" ],
        sexAwait: "男",
        yearsAry: u,
        yearModuleShow: !1,
        yearsVlaue: "2022",
        yearsAwait: "2022",
        focusOn: "",
        userInfo: {
            memId: "",
            avatar: "",
            vipLevel: "",
            mobile: "",
            nickname: "",
            sex: "",
            realName: "",
            groups: "",
            enterYear: "",
            address: "",
            remark: ""
        }
    },
    onLoad: function(e) {},
    onReady: function() {},
    onShow: function() {
        this.getUserInfo();
    },
    onHide: function() {},
    onUnload: function() {},
    onShareAppMessage: function() {},
    getUserInfo: function() {
        var e = this;
        return r(a().mark(function r() {
            var n, i;
            return a().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), a.next = 3, s.get("/member/member/getInfo");

                  case 3:
                    n = a.sent, wx.hideLoading(), 200 === n.code ? e.setData((t(i = {}, "userInfo.memId", n.user.memId), 
                    t(i, "userInfo.deptName", n.user.deptName), t(i, "userInfo.avatar", n.user.avatar), 
                    t(i, "userInfo.vipLevel", n.user.vipLevel), t(i, "userInfo.mobile", n.user.mobile), 
                    t(i, "userInfo.nickname", n.user.nickname), t(i, "userInfo.sex", n.user.sex), t(i, "userInfo.realName", n.user.realName), 
                    t(i, "userInfo.enterYear", n.user.enterYear), t(i, "userInfo.groups", n.user.groups), 
                    t(i, "userInfo.address", n.user.address), i)) : o.error("获取用户信息失败：" + n.msg);

                  case 6:
                  case "end":
                    return a.stop();
                }
            }, r);
        }))();
    },
    nicknameChange: function(a) {
        var r = this;
        e && clearTimeout(e), e = setTimeout(function() {
            var e;
            r.setData((t(e = {}, "userInfo.nickname", a.detail.value), t(e, "isModify", !0), 
            e));
        }, 300);
    },
    realNameChange: function(a) {
        var r = this;
        e && clearTimeout(e), e = setTimeout(function() {
            var e;
            r.setData((t(e = {}, "userInfo.realName", a.detail.value), t(e, "isModify", !0), 
            e));
        }, 300);
    },
    groupsChange: function(a) {
        var r = this;
        e && clearTimeout(e), e = setTimeout(function() {
            var e;
            r.setData((t(e = {}, "userInfo.groups", a.detail.value), t(e, "isModify", !0), e));
        }, 300);
    },
    addressChange: function(a) {
        var r = this;
        e && clearTimeout(e), e = setTimeout(function() {
            var e;
            r.setData((t(e = {}, "userInfo.address", a.detail.value), t(e, "isModify", !0), 
            e));
        }, 300);
    },
    onChooseAvatar: function(e) {
        var a, r = e.detail.avatarUrl;
        this.setData((t(a = {}, "userInfo.avatar", r), t(a, "isModify", !0), a));
    },
    changeAvatar: function() {
        var e = this;
        return r(a().mark(function r() {
            var n;
            return a().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    n = e, wx.chooseMedia({
                        count: 1,
                        mediaType: [ "image" ],
                        sourceType: [ "album", "camera" ],
                        maxDuration: 30,
                        camera: "front",
                        success: function(e) {
                            e.tempFiles[0].size > 2097152 ? wx.showToast({
                                title: "头像图片过大（不能超过2M）",
                                icon: "none"
                            }) : s.uploadimg("/common/upload", e.tempFiles[0].tempFilePath).then(function(e) {
                                console.info(e);
                                var a, r = JSON.parse(e);
                                200 == r.code ? n.setData((t(a = {}, "userInfo.avatar", r.url), t(a, "isModify", !0), 
                                a)) : (o.error("图片上传失败：" + r.msg), wx.showToast({
                                    title: "图片上传失败：" + r.msg,
                                    icon: "none"
                                }));
                            }).catch(function(e) {
                                o.error("图片上传异常：" + e), wx.showToast({
                                    title: "图片上传异常：" + e,
                                    icon: "none"
                                });
                            });
                        }
                    });

                  case 2:
                  case "end":
                    return a.stop();
                }
            }, r);
        }))();
    },
    onOAuth: function(e) {
        if (!this.data.isLogin) {
            var a = e.detail;
            a.login && this.setData({
                isLogin: !0
            }), this.setData({
                avatar: a.user.avatar,
                memId: a.user.memId,
                vipLevel: a.user.vipLevel,
                deptName: a.user.deptName,
                mobile: a.user.mobile,
                nickname: a.user.nickname,
                sex: a.user.sex,
                realName: a.user.realName,
                enterYear: a.user.enterYear,
                groups: a.user.groups,
                address: a.user.address
            });
        }
    },
    handleGetPhoneNumber: function(e) {
        var n = this;
        return r(a().mark(function r() {
            var i, u, l;
            return a().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    return i = getApp(), wx.showLoading({
                        title: ""
                    }), a.next = 4, s.get("/auth/wxapp/" + i.globalData.appId + "/phoneCode", {
                        code: e.detail.code
                    });

                  case 4:
                    u = a.sent, wx.hideLoading(), 200 === u.code ? (i.globalData.userInfo.mobile !== u.data.purePhoneNumber && n.setData({
                        isModify: !0
                    }), n.setData((t(l = {}, "userInfo.mobile", u.data.purePhoneNumber), t(l, "userInfo.remark", u.data.watermark.timestamp), 
                    l))) : o.error("获取手机号码失败：" + u.msg);

                  case 7:
                  case "end":
                    return a.stop();
                }
            }, r);
        }))();
    },
    getSessionKey: function() {
        return r(a().mark(function e() {
            var t, r, u;
            return a().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), t = (0, n.promisify)(wx.login), e.next = 4, t();

                  case 4:
                    return r = e.sent, e.prev = 5, e.next = 8, s.get("/auth/wxapp/" + i.globalData.appId + "/getSessionKey?code=" + r.code);

                  case 8:
                    u = e.sent, wx.hideLoading(), 200 === u.code ? (i.globalData.openid = u.session.openid, 
                    i.globalData.sessionKey = u.session.sessionKey) : o.error("CODE获取sessionKey失败：" + u.msg);

                  case 11:
                    return e.prev = 11, e.finish(11);

                  case 13:
                  case "end":
                    return e.stop();
                }
            }, e, null, [ [ 5, , 11, 13 ] ]);
        }))();
    },
    mobileChangeEvent: function(e) {},
    editFocus: function(e) {
        var a, r = "userInfo." + e.currentTarget.dataset.fieldname;
        this.setData((t(a = {}, r, ""), t(a, "focusOn", e.currentTarget.dataset.fieldname), 
        a));
    },
    openYearModuleShow: function() {
        this.setData({
            yearModuleShow: !0
        });
    },
    confirmYearModuleShow: function(e) {
        var a;
        this.setData((t(a = {}, "userInfo.enterYear", e.detail.value), t(a, "isModify", !0), 
        a)), this.setData({
            yearModuleShow: !1
        });
    },
    cancelYearModuleShow: function() {
        this.setData({
            yearModuleShow: !1
        });
    },
    openSexModuleShow: function() {
        this.setData({
            sexModuleShow: !0
        });
    },
    confirmSexModuleShow: function(e) {
        var a, r = e.detail.value;
        this.setData((t(a = {}, "userInfo.sex", "男" === r ? "0" : "女" === r ? "1" : "2"), 
        t(a, "isModify", !0), a)), this.setData({
            sexModuleShow: !1
        });
    },
    cancelSexModuleShow: function() {
        this.setData({
            sexModuleShow: !1
        });
    },
    handleSaveUserInfoClick: function() {
        var e = this;
        return r(a().mark(function t() {
            var r, n;
            return a().wrap(function(a) {
                for (;;) switch (a.prev = a.next) {
                  case 0:
                    if (e.data.isModify || wx.navigateBack({
                        delta: 1
                    }), i.globalData.userInfo.mobile !== e.data.userInfo.mobile || i.globalData.userInfo.nickname !== e.data.userInfo.nickname || i.globalData.userInfo.sex !== e.data.userInfo.sex || i.globalData.userInfo.realName !== e.data.userInfo.realName || i.globalData.userInfo.enterYear !== e.data.userInfo.enterYear || i.globalData.userInfo.groups !== e.data.userInfo.groups || i.globalData.userInfo.address !== e.data.userInfo.address || i.globalData.userInfo.avatar !== e.data.userInfo.avatar || !1 !== e.data.isModify) {
                        a.next = 6;
                        break;
                    }
                    return o.info("已是最新"), wx.showToast({
                        title: "已是最新",
                        icon: "none"
                    }), wx.navigateBack({
                        delta: 1
                    }), a.abrupt("return");

                  case 6:
                    return wx.showLoading({
                        title: ""
                    }), a.next = 9, s.jsonPost("/member/member/selfUpdate", e.data.userInfo);

                  case 9:
                    r = a.sent, wx.hideLoading(), 200 === r.code ? (wx.showToast({
                        title: "更新成功",
                        icon: "none"
                    }), n = Object.assign(i.globalData.userInfo, e.data.userInfo), e.setUserStore({
                        user: n
                    }), wx.navigateBack({
                        delta: 1
                    })) : (o.error("用户数据更新失败：" + r.msg), wx.showToast({
                        title: "用户数据更新失败：" + r.msg,
                        icon: "none"
                    })), wx.hideLoading();

                  case 13:
                  case "end":
                    return a.stop();
                }
            }, t);
        }))();
    },
    getUserStore: function() {
        return wx.getStorageSync("userInfoData") || {};
    },
    setUserStore: function(e) {
        wx.setStorageSync("userInfoData", e);
    }
});