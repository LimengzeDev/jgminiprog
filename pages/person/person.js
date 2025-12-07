var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), r = require("../../@babel/runtime/helpers/asyncToGenerator"), a = new (require("../../utils/log.js").Logs)(), t = require("../../utils/request.js");

getApp();

Page({
    data: {
        memId: "",
        nickname: "",
        realName: "",
        mobile: "",
        avatar: "",
        groups: "",
        sex: "",
        enterYear: "",
        isLogin: ""
    },
    onLoad: function(e) {},
    onReady: function() {},
    onShow: function() {
        this.getUserInfo();
    },
    inputFocus: function(e) {
        e.currentTarget;
        console.log(e);
    },
    handlePerfectUserClick: function() {
        wx.navigateTo({
            url: "/pages/perfectuser/perfectuser"
        });
    },
    getUserInfo: function() {
        var s = this;
        return r(e().mark(function r() {
            var n;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: ""
                    }), e.next = 3, t.get("/member/member/getInfo");

                  case 3:
                    n = e.sent, wx.hideLoading(), 200 === n.code ? s.setData({
                        avatar: n.user.avatar,
                        memId: n.user.memId,
                        deptName: n.user.deptName,
                        mobile: n.user.mobile,
                        realName: n.user.realName,
                        nickname: n.user.nickname,
                        groups: n.user.groups,
                        sex: n.user.sex,
                        enterYear: n.user.enterYear
                    }) : a.error("获取用户信息失败：" + n.msg);

                  case 6:
                  case "end":
                    return e.stop();
                }
            }, r);
        }))();
    },
    onOAuth: function(e) {
        if (!this.data.isLogin) {
            var r = e.detail;
            r.login && this.setData({
                isLogin: !0
            }), this.setData({
                avatar: r.user.avatar,
                memId: r.user.memId,
                deptName: r.user.deptName,
                mobile: r.user.mobile,
                realName: r.user.realName,
                nickname: r.user.nickname,
                groups: r.user.groups,
                sex: r.user.sex,
                enterYear: r.user.enterYear
            });
        }
    }
});