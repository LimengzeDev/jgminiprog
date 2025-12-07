Page({
    data: {
        money: 0,
        keyword: "",
        hideMoney: !1,
        give: 0
    },
    onLoad: function(e) {
        this.setData({
            give: e.give || 0,
            money: e.money,
            keyword: e.keyword,
            hideMoney: e.hideMoney || !1
        });
    },
    handleGo: function() {
        wx.redirectTo({
            url: "/pages/index/index?notJump=true"
        });
    }
});