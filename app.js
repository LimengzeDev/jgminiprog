var o = require("./utils/log.js"), t = (require("./utils/request.js"), require("./utils/util.js"), 
new o.Logs());

App({
    onLaunch: function() {
        this.checkNetwork();
        var o = wx.getAccountInfoSync();
        t.info("app v240707 start onLaunch:" + JSON.stringify(o)), o && o.miniProgram && (this.globalData.appId = o.miniProgram.appId, 
        this.globalData.host = "https://app.zgzys.cn", "develop" === o.miniProgram.envVersion || "trial" === o.miniProgram.envVersion || "test" === envVersion ? (wx.setEnableDebug({
            enableDebug: !0
        }), this.globalData.host = "https://app2.zgzys.cn") : this.globalData.host = "https://app.zgzys.cn");
    },
    onShow: function(o) {
        if (console.log("onShow, options: ", o), wx.canIUse("getUpdateManager")) {
            var t = wx.getUpdateManager();
            t.onCheckForUpdate(function(o) {
                o.hasUpdate && (this.globalData.sid = "", wx.clearStorage(), console.log("res.hasUpdate===="), 
                t.onUpdateReady(function() {
                    wx.showModal({
                        title: "更新提示",
                        content: "新版本已经准备好，是否重启应用？",
                        success: function(o) {
                            o.confirm && t.applyUpdate();
                        }
                    });
                }), t.onUpdateFailed(function() {
                    wx.showModal({
                        title: "已经有新版本了哟~",
                        content: "新版本已经上线啦~，请您删除当前小程序，重新搜索打开哟~"
                    });
                }));
            });
        }
    },
    checkNetwork: function() {
        wx.getNetworkType({
            success: function(o) {
                "none" == o.networkType && wx.showToast({
                    title: "无网络，请稍后再试",
                    icon: "none",
                    duration: 3e3
                });
            }
        }), wx.onNetworkStatusChange(function(o) {
            o.isConnected || wx.showToast({
                title: "无网络，请稍后再试",
                icon: "none",
                duration: 3e3
            });
        });
    },
    globalData: {
        host: void 0,
        appId: void 0,
        token: void 0,
        openid: void 0,
        sessionKey: void 0,
        deviceId: void 0,
        cardNum: void 0,
        devNo: void 0,
        userInfo: {},
        nameBindStatus: "0"
    }
});