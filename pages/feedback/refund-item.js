var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), a = require("../../@babel/runtime/helpers/objectSpread2"), r = require("../../utils/request.js");

Component({
    properties: {
        refund: {
            type: Object,
            observer: function(e, t, r) {
                if (console.log("newVal:" + JSON.stringify(e)), "tabitemrefundLog" == e.tab) {
                    this.setData({
                        type: "消费",
                        title: "退款申请",
                        orderCode: e.applyCode,
                        createTime: e.createTime,
                        list: [ {
                            key: "状态",
                            val: e.status
                        }, {
                            key: "退款理由",
                            val: e.applyReason
                        }, {
                            key: "申请退款金额",
                            val: e.applyMoney
                        }, {
                            key: "成功退款金额",
                            val: e.successMoney
                        }, {
                            key: "处理时间",
                            val: e.endTime
                        } ]
                    });
                    var s = "申请中";
                    "1" == e.status ? s = "处理中" : "2" == e.status ? s = "已部分完成" : "3" == e.status ? s = "已完成" : "4" == e.status ? s = "已失败" : "5" == e.status && (s = "已取消");
                    var n = this.data.list.map(function(e, t) {
                        return 0 === t ? a(a({}, e), {}, {
                            val: s
                        }) : e;
                    });
                    this.setData({
                        list: n,
                        status: s
                    });
                }
            }
        }
    },
    data: {
        isExpand: !1,
        type: "",
        status: "",
        createTime: "0000-00-00 00:00:00",
        title: "",
        orderCode: "",
        money: "",
        list: []
    },
    methods: {
        collapse: function() {
            this.setData({
                isExpand: !1
            });
        },
        expand: function() {
            this.setData({
                isExpand: !0
            });
        },
        refundCancelConfirm: function(s) {
            var n = this;
            return t(e().mark(function t() {
                var i, o, u;
                return e().wrap(function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return i = "", e.prev = 1, e.next = 4, r.jsonPost("/member/apply/refundCancel?orderCode=" + s.currentTarget.dataset.word[0]);

                      case 4:
                        200 == (o = e.sent).code ? (i = "已取消退款申请", "已取消", u = n.data.list.map(function(e, t) {
                            return 0 === t ? a(a({}, e), {}, {
                                val: "已取消"
                            }) : e;
                        }), n.setData({
                            list: u,
                            status: "已取消"
                        })) : i = o.msg || "取消申请失败", e.next = 11;
                        break;

                      case 8:
                        e.prev = 8, e.t0 = e.catch(1), i = "网络异常";

                      case 11:
                        return e.prev = 11, wx.hideLoading(), i && wx.showToast({
                            title: i,
                            icon: "none"
                        }), e.finish(11);

                      case 15:
                      case "end":
                        return e.stop();
                    }
                }, t, null, [ [ 1, 8, 11, 15 ] ]);
            }))();
        }
    }
});