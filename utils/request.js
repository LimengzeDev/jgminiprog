var t = {
    post: function(t, o) {
        return new Promise(function(e, a) {
            var n = getApp();
            wx.request({
                url: n.globalData.host + t,
                data: o,
                method: "POST",
                timeout: 2e4,
                header: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    token: n.globalData.token
                },
                success: function(o) {
                    200 == o.statusCode ? (n.globalData.token && 401 == o.data.code && (console.info("POST==token FAIL==", "url:".concat(t), o), 
                    n.globalData.token = "", wx.setStorageSync("userInfoData", {}), wx.hideLoading(), 
                    a()), e(o.data)) : (console.info("http status fail", "url:".concat(t), "http statusCode:" + o.statusCode), 
                    wx.hideLoading(), a("HTTP状态异常:" + o.statusCode));
                },
                fail: function(o) {
                    console.info("http request fail", "url:".concat(t), o), wx.hideLoading(), a("网络异常");
                }
            });
        });
    },
    get: function(t, o) {
        return new Promise(function(e, a) {
            var n = getApp();
            wx.request({
                url: n.globalData.host + t,
                data: o,
                header: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    token: n.globalData.token
                },
                method: "GET",
                success: function(o) {
                    200 == o.statusCode ? (n.globalData.token && 401 == o.data.code && (console.info("token verify FAIL", "url:".concat(t), o), 
                    n.globalData.token = "", wx.setStorageSync("userInfoData", {}), wx.hideLoading(), 
                    setTimeout(function() {
                        wx.redirectTo({
                            url: "../index/index?hitMsg=" + o.msg
                        });
                    }, 3e3), a("请先登录")), e(o.data)) : (console.info("request status fail", "url:".concat(t), "statusCode:" + o.statusCode), 
                    wx.hideLoading(), a("HTTP状态异常:" + o.statusCode));
                },
                fail: function(o) {
                    console.info("http request fail", "url:".concat(t), o), wx.hideLoading(), a("网络异常");
                }
            });
        });
    },
    postWx: function(t, o) {
        return new Promise(function(e, a, n) {
            wx.request(Object.assign({
                url: t,
                data: o,
                method: "POST",
                success: e,
                fail: a
            }, n));
        });
    },
    getWx: function(t, o) {
        return new Promise(function(e, a) {
            wx.request({
                url: t,
                data: o,
                method: "GET",
                success: e,
                fail: a
            });
        });
    },
    jsonPost: function(t, o) {
        return new Promise(function(e, a) {
            var n = getApp();
            wx.request({
                url: n.globalData.host + t,
                data: o,
                method: "POST",
                header: {
                    "content-type": "application/json",
                    token: n.globalData.token
                },
                success: function(o) {
                    200 == o.statusCode ? (n.globalData.token && 401 == o.data.code && (console.info("POST==token FAIL==", "url:".concat(t), o), 
                    n.globalData.token = "", wx.setStorageSync("userInfoData", {}), wx.hideLoading(), 
                    a()), e(o.data)) : (console.info("http status fail", "url:".concat(t), "statusCode:" + o.statusCode), 
                    wx.hideLoading(), a("HTTP状态异常:" + o.statusCode));
                },
                fail: function(o) {
                    wx.hideLoading(), console.info("request fail", "url:".concat(t), o), a("网络异常");
                }
            });
        });
    },
    uploadimg: function(t, o) {
        return new Promise(function(e, a) {
            var n = getApp();
            wx.uploadFile({
                url: n.globalData.host + t,
                filePath: o,
                name: "file",
                header: {
                    "Content-Type": "multipart/form-data",
                    token: "Bearer " + n.globalData.token
                },
                formData: {
                    sequence: 0
                },
                success: function(t) {
                    e(t.data);
                },
                fail: function(t) {
                    console.log("fail:" + t), a("网络异常");
                },
                complete: function() {}
            });
        });
    },
    error: {
        serviceError: "网络异常，请稍后再试",
        networkError: "无效的网络"
    }
};

module.exports = t;