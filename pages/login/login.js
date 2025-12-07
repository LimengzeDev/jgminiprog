var e, t, n = require("../../@babel/runtime/helpers/regeneratorRuntime"), a = require("../../@babel/runtime/helpers/asyncToGenerator"), o = require("../../@babel/runtime/helpers/defineProperty"), r = new (require("../../utils/log.js").Logs)(), s = require("../../utils/request.js"), i = getApp();

Page({
    data: {
        userInfo: {
            username: "",
            password: "",
            password2: "",
            uuid: "",
            isRegister: !0
        }
    },
    onLoad: function(e) {},
    onReady: function() {},
    onShow: function() {
        var e = wx.getStorageSync("userInfoData") || {};
        this.setData(o({}, "userInfo.uuid", e.user ? e.user.wechatMiniOpenid : ""));
    },
    inputFocus: function(e) {
        e.currentTarget;
        console.log(e);
    },
    handleLoginClick: function() {
        this.data.userInfo.isRegister ? this.register() : this.login();
    },
    handleToRegisterClick: function() {
        this.setData(o({}, "userInfo.isRegister", !0));
    },
    handleToLoginClick: function() {
        this.setData(o({}, "userInfo.isRegister", !1));
    },
    handleNoRegisterClick: function() {
        this.openIdRegister();
    },
    handleWechatClick: function() {
        wx.navigateBack({
            delta: 1
        });
    },
    login: function() {
        var e = this;
        return a(n().mark(function t() {
            var a;
            return n().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), t.next = 3, s.jsonPost("/auth/h5/login", e.data.userInfo);

                  case 3:
                    a = t.sent, wx.hideLoading(), 200 === a.code && a.token ? (i.globalData.token = a.token, 
                    i.globalData.openid = a.openid, Object.assign(i.globalData.userInfo, a.user), e.setUserStore({
                        user: i.globalData.userInfo
                    }), e.setUserStore({
                        login: i.globalData.token
                    }), wx.navigateBack({
                        delta: 1
                    })) : (r.error("用户登陆失败：" + a.msg), wx.showToast({
                        title: "用户登陆失败：" + a.msg,
                        icon: "none",
                        duration: 2e3
                    }));

                  case 6:
                  case "end":
                    return t.stop();
                }
            }, t);
        }))();
    },
    register: function() {
        var e = this;
        return a(n().mark(function t() {
            var a;
            return n().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (e.data.userInfo.password == e.data.userInfo.password2) {
                        t.next = 3;
                        break;
                    }
                    return wx.showToast({
                        title: "两次输入密码不一致",
                        icon: "none",
                        duration: 2e3
                    }), t.abrupt("return");

                  case 3:
                    return wx.showLoading({
                        title: ""
                    }), t.next = 6, s.jsonPost("/auth/h5/register", e.data.userInfo);

                  case 6:
                    a = t.sent, wx.hideLoading(), 200 === a.code ? (wx.showToast({
                        title: "用户注册成功！请登录",
                        icon: "none",
                        duration: 2e3
                    }), e.setData(o({}, "userInfo.isRegister", !1))) : (r.error("用户注册失败：" + a.msg), 
                    wx.showToast({
                        title: "用户注册失败：" + a.msg,
                        icon: "none",
                        duration: 2e3
                    }));

                  case 9:
                  case "end":
                    return t.stop();
                }
            }, t);
        }))();
    },
    openIdRegister: function() {
        var e = this;
        return a(n().mark(function t() {
            var a;
            return n().wrap(function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), t.next = 3, s.jsonPost("/auth/h5/openIdRegister", e.data.userInfo);

                  case 3:
                    a = t.sent, wx.hideLoading(), 200 === a.code && a.token ? (i.globalData.token = a.token, 
                    i.globalData.openid = a.openid, Object.assign(i.globalData.userInfo, a.user), e.setUserStore({
                        user: i.globalData.userInfo
                    }), e.setUserStore({
                        login: i.globalData.token
                    }), wx.navigateBack({
                        delta: 1
                    })) : (r.error("系统处理失败, 请重试：" + a.msg), wx.showToast({
                        title: "系统处理失败, 请重试：" + a.msg,
                        icon: "none",
                        duration: 2e3
                    }));

                  case 6:
                  case "end":
                    return t.stop();
                }
            }, t);
        }))();
    },
    onOAuth: function(e) {
        this.data.isLogin || wx.navigateBack({
            delta: 1
        });
    },
    getUserStore: function() {
        return wx.getStorageSync("userInfoData") || {};
    },
    setUserStore: function(e) {
        var t = this.getUserStore();
        Object.assign(t, e), wx.setStorageSync("userInfoData", t);
    },
    usernameChange: function(t) {
        var n = this;
        e && clearTimeout(e), e = setTimeout(function() {
            n.setData(o({}, "userInfo.username", t.detail.value));
        }, 300);
    },
    passwordChange: function(t) {
        var n = this;
        e && clearTimeout(e), e = setTimeout(function() {
            n.setData(o({}, "userInfo.password", t.detail.value));
        }, 300);
    },
    passwordChange2: function(e) {
        var n = this;
        t && clearTimeout(t), t = setTimeout(function() {
            n.setData(o({}, "userInfo.password2", e.detail.value));
        }, 300);
    }
});