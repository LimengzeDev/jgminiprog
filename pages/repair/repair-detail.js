var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), a = (getApp(), 
require("../../utils/request.js")), r = require("../../utils/util.js");

Page({
    data: {
        offline: !1,
        recordId: "",
        imgs: [ {
            id: 1
        }, {
            id: 2
        }, {
            id: 3
        }, {
            id: 4
        }, {
            id: 5
        } ],
        src: "../../assets/imgs/star.png",
        src1: "../../assets/imgs/star_yellow.png",
        starId: "",
        pictures: [],
        repairDetail: {},
        status: "",
        faultType: "",
        ossUrl: "https://jingeyun.oss-cn-guangzhou.aliyuncs.com",
        evaluationContent: "",
        image1: "",
        image2: "",
        deviceAddress: "",
        orderCode: ""
    },
    onLoad: function(e) {
        this.loadData(e.id), this.setData({
            status: e.status,
            faultType: e.faultType
        });
    },
    loadData: function(r) {
        var s = this;
        return t(e().mark(function t() {
            var i, n;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return e.prev = 0, e.next = 3, a.get("/device/deviceRepair/" + r);

                  case 3:
                    200 == (i = e.sent).code ? (i.data.images && (n = i.data.images.split(","), s.setData({
                        image1: n.length > 0 ? n[0] : "",
                        image2: n.length > 1 ? n[1] : ""
                    })), s.setData({
                        repairDetail: i.data,
                        recordId: r,
                        starId: i.data.evaluation,
                        evaluationContent: i.data.evaluationContent,
                        orderCode: i.data.orderCode,
                        deviceAddress: i.data.deviceAddress
                    })) : wx.showToast({
                        title: i.msg || "报修详情查找失败",
                        icon: "none"
                    }), e.next = 10;
                    break;

                  case 7:
                    e.prev = 7, e.t0 = e.catch(0), wx.showToast({
                        title: "网络异常",
                        icon: "none"
                    });

                  case 10:
                    return e.prev = 10, e.finish(10);

                  case 12:
                    return e.abrupt("return", {});

                  case 13:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 0, 7, 10, 12 ] ]);
        }))();
    },
    handleImageTap: function(e) {
        this.data.repairDetail.evaluation || this.setData({
            starId: e.currentTarget.dataset.id
        });
    },
    preview: function(e) {
        r.previewImage(e.currentTarget.dataset.src, [ e.currentTarget.dataset.src ]);
    },
    setContent: function(e) {
        var t = e.detail.value;
        this.setData({
            evaluationContent: t
        });
    },
    setOffline: function(e) {
        this.setData({
            offline: e
        });
    },
    submitForm: function() {
        var r = this;
        return t(e().mark(function t() {
            var s;
            return e().wrap(function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return wx.showLoading({
                        title: "正在提交数据"
                    }), e.prev = 1, r.data.repairDetail.evaluation = r.data.starId, r.data.repairDetail.evaluationContent = r.data.evaluationContent, 
                    e.next = 6, a.jsonPost("/device/deviceRepair/update", r.data.repairDetail);

                  case 6:
                    s = e.sent, wx.hideLoading(), 200 == s.code ? wx.redirectTo({
                        url: "./success"
                    }) : (r.setData({
                        paths: []
                    }), wx.showToast({
                        title: s.msg || "提交失败"
                    })), e.next = 13;
                    break;

                  case 11:
                    e.prev = 11, e.t0 = e.catch(1);

                  case 13:
                    return e.prev = 13, e.finish(13);

                  case 15:
                  case "end":
                    return e.stop();
                }
            }, t, null, [ [ 1, 11, 13, 15 ] ]);
        }))();
    },
    reload: function() {
        this.loadData();
    }
});