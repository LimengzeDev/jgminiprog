var e, t, n = require("../../@babel/runtime/helpers/regeneratorRuntime"), r = require("../../@babel/runtime/helpers/asyncToGenerator"), a = require("miniprogram-api-promise"), o = require("../../utils/log.js"), s = require("../../utils/request.js"), i = new o.Logs();

Component({
    properties: {
        model: {
            type: Number,
            value: 1
        }
    },
    data: {
        showGetUserInfo: !1,
        showGetUserPhone: !1,
        showToUserInfo: !1
    },
    pageLifetimes: {
        show: function() {
            this.data.model && this.onReady();
        }
    },
    lifetimes: {
        attached: (t = r(n().mark(function e() {
            return n().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                  case "end":
                    return e.stop();
                }
            }, e);
        })), function() {
            return t.apply(this, arguments);
        }),
        ready: function() {
            var e = this;
            return r(n().mark(function t() {
                return n().wrap(function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        getApp(), e.proxyData = {}, e.proxyData = new Proxy(e.proxyData, {
                            set: function(t, n, r, a) {
                                var o = e.getUserStore();
                                return "user" === n && (i.info("user proxy data change:" + JSON.stringify(r)), o.user = r, 
                                e.setUserStore({
                                    user: r
                                })), "login" === n && (i.info("login proxy data change:" + JSON.stringify(r)), o.login = r, 
                                e.setUserStore({
                                    login: r
                                })), Reflect.set(t, n, r, a);
                            }
                        });

                      case 3:
                      case "end":
                        return t.stop();
                    }
                }, t);
            }))();
        }
    },
    methods: {
        onReady: function() {
            var t = this;
            return r(n().mark(function r() {
                var o, s, u, c;
                return n().wrap(function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        return o = getApp(), s = t.getUserStore(), !1, n.prev = 3, n.next = 6, (0, a.promisify)(wx.checkSession)();

                      case 6:
                        !0, n.next = 12;
                        break;

                      case 9:
                        n.prev = 9, n.t0 = n.catch(3), !1;

                      case 12:
                        if (i.info("OAuth onReady local store:" + JSON.stringify(s)), !s.login) {
                            n.next = 28;
                            break;
                        }
                        if (i.info("token valid, no need to login"), u = s.user, o.globalData.token = s.login, 
                        o.globalData.userInfo = s.user, o.globalData.openid = s.user.wechatMiniOpenid, u && u.nickname) {
                            n.next = 24;
                            break;
                        }
                        return n.next = 22, t.getUserInfo();

                      case 22:
                        u = n.sent, t.proxyData.user = u;

                      case 24:
                        return t.changeState(), n.abrupt("return");

                      case 28:
                        return i.info("token and session not valid, go to sessionLogin"), n.next = 31, t.sessionLogin();

                      case 31:
                        c = n.sent, i.info("sessionLogin finished, token=" + c), c || (e && clearTimeout(e), 
                        e = setTimeout(function() {
                            t.changeState();
                        }, 500));

                      case 34:
                      case "end":
                        return n.stop();
                    }
                }, r, null, [ [ 3, 9 ] ]);
            }))();
        },
        changeState: function() {
            var e = getApp(), t = e.globalData.token && e.globalData.userInfo;
            if (i.info("changeState isLogin:" + !!t), t) return i.info("triggerEvent oauth"), 
            void this.triggerEvent("oauth", {
                login: e.globalData.token,
                user: e.globalData.userInfo
            });
            var n = this.getUserStore();
            i.info("changeState store:", JSON.stringify(n)), n.user && n.user.avatar && n.user.nickname ? n.user.mobile && n.login ? (this.setData({
                showGetUserInfo: !1,
                showGetUserPhone: !1
            }), e.globalData.userInfo = n.user, e.globalData.token = n.login, this.triggerEvent("oauth", n)) : (i.info("showGetUserPhone."), 
            this.setData({
                showGetUserInfo: !1,
                showGetUserPhone: !0
            })) : (i.info("showGetUserInfo"), this.setData({
                showGetUserInfo: !0,
                showGetUserPhone: !1
            }));
        },
        setLoginInfo: function(e) {
            var t = this;
            return r(n().mark(function r() {
                var a, o;
                return n().wrap(function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        if (a = getApp(), !e.login) {
                            n.next = 14;
                            break;
                        }
                        if (i.info("token valid, no need to login"), o = e.user, a.globalData.token = e.login, 
                        a.globalData.userInfo = e.user, a.globalData.openid = e.user.wechatMiniOpenid, o && o.nickname) {
                            n.next = 12;
                            break;
                        }
                        return n.next = 10, t.getUserInfo();

                      case 10:
                        o = n.sent, t.proxyData.user = o;

                      case 12:
                        return t.changeState(), n.abrupt("return");

                      case 14:
                      case "end":
                        return n.stop();
                    }
                }, r);
            }))();
        },
        getUserStore: function() {
            return wx.getStorageSync("userInfoData") || {};
        },
        setUserStore: function(e) {
            var t = this.getUserStore();
            Object.assign(t, e), wx.setStorageSync("userInfoData", t);
        },
        handleGetUserProfile: function(e) {
            var t, a = this, o = getApp();
            wx.getUserProfile({
                desc: "用于完善会员资料",
                success: (t = r(n().mark(function e(t) {
                    var r, s;
                    return n().wrap(function(e) {
                        for (;;) switch (e.prev = e.next) {
                          case 0:
                            if (i.info("getUserProfile:" + JSON.stringify(t)), r = a.getUserStore(), s = Object.assign({}, r.user, {
                                avatar: t.userInfo.avatarUrl,
                                nickname: t.userInfo.nickName,
                                wechatMiniOpenid: o.globalData.openid
                            }), a.proxyData.user = s, !o.globalData.token) {
                                e.next = 7;
                                break;
                            }
                            return e.next = 7, autoRegisterUser();

                          case 7:
                            a.changeState();

                          case 8:
                          case "end":
                            return e.stop();
                        }
                    }, e);
                })), function(e) {
                    return t.apply(this, arguments);
                }),
                fail: function(e) {
                    i.error("getUserProfile失败：" + e), a.changeState();
                }
            });
        },
        handleGetPhoneNumber: function(e) {
            var t = this;
            return r(n().mark(function r() {
                var a, o, u, c;
                return n().wrap(function(n) {
                    for (;;) switch (n.prev = n.next) {
                      case 0:
                        if (!(a = getApp()).globalData.token) {
                            n.next = 4;
                            break;
                        }
                        return t.setData({
                            showGetUserInfo: !1,
                            showGetUserPhone: !1
                        }), n.abrupt("return");

                      case 4:
                        if (e.detail.encryptedData) {
                            n.next = 7;
                            break;
                        }
                        return wx.navigateTo({
                            url: "../login/login"
                        }), n.abrupt("return");

                      case 7:
                        if (i.info("----decrypt sessionKey:" + a.globalData.sessionKey), a.globalData.sessionKey && "undefined" !== a.globalData.sessionKey) {
                            n.next = 12;
                            break;
                        }
                        return i.info("sessionLogin:1"), n.next = 12, t.sessionLogin();

                      case 12:
                        return wx.showLoading({
                            title: ""
                        }), n.next = 15, s.jsonPost("/auth/wxapp/" + a.globalData.appId + "/phoneInfo", {
                            sessionKey: a.globalData.sessionKey,
                            rawData: e.detail.rawData,
                            encryptedData: e.detail.encryptedData,
                            iv: e.detail.iv
                        });

                      case 15:
                        if (o = n.sent, wx.hideLoading(), 200 !== o.code) {
                            n.next = 25;
                            break;
                        }
                        return u = t.getUserStore(), c = Object.assign({}, u.user, {
                            mobile: o.data.purePhoneNumber
                        }), t.proxyData.user = c, n.next = 23, t.autoRegisterUser();

                      case 23:
                        n.next = 26;
                        break;

                      case 25:
                        i.error("获取手机号码失败：" + o.msg);

                      case 26:
                        t.changeState();

                      case 27:
                      case "end":
                        return n.stop();
                    }
                }, r);
            }))();
        },
        sessionLogin: function() {
            var e = this;
            return r(n().mark(function t() {
                var r, o, u, c, g;
                return n().wrap(function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return wx.showLoading({
                            title: ""
                        }), r = (0, a.promisify)(wx.login), t.next = 4, r();

                      case 4:
                        return o = t.sent, u = getApp(), t.prev = 6, t.next = 9, s.get("/auth/wxapp/" + u.globalData.appId + "/login?code=" + o.code);

                      case 9:
                        if (c = t.sent, wx.hideLoading(), 200 !== c.code) {
                            t.next = 25;
                            break;
                        }
                        if (u.globalData.openid = c.session.openid, u.globalData.sessionKey = c.session.sessionKey, 
                        !c.token) {
                            t.next = 22;
                            break;
                        }
                        return e.proxyData.login = c.token, e.proxyData.user = c.user, g = {
                            login: c.token,
                            user: c.user
                        }, e.setLoginInfo(g), t.abrupt("return", c.token);

                      case 22:
                        i.info("新用户未注册");

                      case 23:
                        t.next = 26;
                        break;

                      case 25:
                        i.error("CODE登录失败：" + c.msg);

                      case 26:
                        return t.prev = 26, t.finish(26);

                      case 28:
                        return t.abrupt("return", null);

                      case 29:
                      case "end":
                        return t.stop();
                    }
                }, t, null, [ [ 6, , 26, 28 ] ]);
            }))();
        },
        getUserInfo: function() {
            return r(n().mark(function e() {
                var t;
                return n().wrap(function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return wx.showLoading({
                            title: ""
                        }), e.next = 3, s.get("/member/member/getInfo");

                      case 3:
                        if (t = e.sent, wx.hideLoading(), 200 !== t.code) {
                            e.next = 9;
                            break;
                        }
                        return e.abrupt("return", t.user);

                      case 9:
                        i.error("获取用户信息失败：" + t.msg);

                      case 10:
                        return e.abrupt("return", null);

                      case 11:
                      case "end":
                        return e.stop();
                    }
                }, e);
            }))();
        },
        autoRegisterUser: function() {
            var e = this;
            return r(n().mark(function t() {
                var r, a, o, u, c;
                return n().wrap(function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        return wx.showLoading({
                            title: ""
                        }), r = e.getUserStore(), a = r.user || {}, o = getApp(), u = {
                            wechatMiniOpenid: o.globalData.openid,
                            mobile: a.mobile,
                            sex: a.sex,
                            scence: a.scence,
                            avatar: a.avatar,
                            nickname: a.nickname,
                            qrDeviceId: o.globalData.deviceId,
                            cardSn: o.globalData.cardNum,
                            devNo: o.globalData.devNo
                        }, t.next = 7, s.jsonPost("/auth/wxapp/" + o.globalData.appId + "/register", u);

                      case 7:
                        200 === (c = t.sent).code ? (e.proxyData.login = c.token, e.proxyData.user = c.user) : (i.error("自动注册失败：" + c.msg), 
                        e.changeState()), wx.hideLoading();

                      case 10:
                      case "end":
                        return t.stop();
                    }
                }, t);
            }))();
        },
        handleToUserInfo: function() {
            this.toUserInfoPage();
        },
        toUserInfoPage: function() {
            wx.navigateTo({
                url: "/pages/userInfo/userInfo"
            });
        }
    }
});