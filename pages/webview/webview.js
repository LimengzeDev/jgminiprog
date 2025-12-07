var t = getApp();

Page({
    data: {
        url: ""
    },
    onLoad: function(n) {
        var e = "https://wxpay-web.welitech.com", a = wx.getAccountInfoSync();
        if (a && a.miniProgram && ("develop" === a.miniProgram.envVersion ? e = "https://wxpay-web-dev.welitech.com" : "trial" === a.miniProgram.envVersion && (e = "https://wxpay-web-test.welitech.com")), 
        e = "".concat(e, "/?t=").concat(new Date().getTime(), "&wxPayParam="), "index" != n.panel) {
            JSON.parse(t.globalData.wxPayObj);
            this.setData({
                url: e + t.globalData.wxPayObj
            }), console.log(this.data.url);
        } else this.setData({
            url: n.url
        });
    },
    onReady: function() {},
    onShow: function() {},
    onHide: function() {},
    onUnload: function() {},
    onPullDownRefresh: function() {},
    onReachBottom: function() {},
    onShareAppMessage: function() {}
});