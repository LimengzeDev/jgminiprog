var e = require("../../@babel/runtime/helpers/regeneratorRuntime"), t = require("../../@babel/runtime/helpers/asyncToGenerator"), a = require("../../utils/request.js");

Component({
    properties: {
        record: {
            type: Object,
            observer: function(e, t, a) {
                "consume" == e.tab ? this.setData({
                    type: "消费",
                    title: e.prodName + "/" + e.devNo,
                    orderCode: e.orderCode,
                    devNo: e.devNo,
                    money: e.amountConsume ? e.amountConsume.toFixed(2) : "0.00",
                    createTime: e.createTime,
                    status: e.statusText,
                    list: [ {
                        key: "订单状态",
                        val: e.statusText
                    }, {
                        key: "设备编号",
                        val: e.devNo
                    }, {
                        key: "设备位置",
                        val: e.address + " " + e.position
                    }, {
                        key: "运营商",
                        val: e.deptName
                    }, {
                        key: "消费方式",
                        val: e.consumeWayText
                    }, {
                        key: "IC卡号",
                        hidden: !e.cardNo,
                        val: e.cardNo
                    }, {
                        key: "开始时间",
                        val: e.startTime
                    }, {
                        key: "支付方式",
                        val: e.payTypeText
                    }, {
                        key: "支付金额",
                        val: e.amountSend ? e.amountSend.toFixed(2) : "0.00"
                    }, {
                        key: "返回金额",
                        val: e.amountReturn ? e.amountReturn.toFixed(2) : "0.00"
                    }, {
                        key: "结账时间",
                        val: e.endTime
                    } ],
                    deptId: e.deptId
                }) : this.setData({
                    type: "充值",
                    title: e.deptName,
                    orderCode: e.orderCode,
                    devNo: "000000",
                    money: (Number(e.money) + Number(e.gift)).toFixed(2),
                    createTime: e.createTime,
                    status: e.statusText,
                    list: [ {
                        key: "订单状态",
                        val: e.statusText
                    }, {
                        key: "商户名称",
                        val: e.deptName
                    }, {
                        key: "支付渠道",
                        val: e.payTypeText
                    }, {
                        key: "充值金额",
                        val: e.money ? e.money.toFixed(2) : ""
                    }, {
                        key: "赠送金额",
                        hidden: 0 == Number(e.gift),
                        val: e.gift ? e.gift.toFixed(2) : "0.00"
                    }, {
                        key: "充值前金额",
                        val: e.balanceBefore ? e.balanceBefore.toFixed(2) : ""
                    }, {
                        key: "充值后金额",
                        val: e.balanceAfter ? e.balanceAfter.toFixed(2) : ""
                    }, {
                        key: "获得积分",
                        hidden: Number(e.points) > 0,
                        val: e.points
                    }, {
                        key: "充值时间",
                        val: e.createTime
                    } ],
                    deptId: e.deptId
                });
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
        list: [],
        deptId: ""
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
        feedbackConfirm: function(e) {
            wx.navigateTo({
                url: "../feedback/feedback?orderCode=".concat(e.currentTarget.dataset.word[0], "&devNo=").concat(e.currentTarget.dataset.word[1])
            });
        },
        refundConfirm: function(r) {
            return t(e().mark(function t() {
                var o, n;
                return e().wrap(function(e) {
                    for (;;) switch (e.prev = e.next) {
                      case 0:
                        return o = "", e.prev = 1, e.next = 4, a.jsonPost("/member/apply/chargeRefund?orderCode=" + r.currentTarget.dataset.word[0]);

                      case 4:
                        n = e.sent, o = 200 == n.code ? "已提交退款请求" : n.msg || "退款请求提交失败", e.next = 12;
                        break;

                      case 8:
                        e.prev = 8, e.t0 = e.catch(1), console.log("异常信息: " + JSON.stringify(e.t0)), o = "网络异常";

                      case 12:
                        return e.prev = 12, wx.hideLoading(), o && wx.showToast({
                            title: o,
                            icon: "none"
                        }), e.finish(12);

                      case 16:
                      case "end":
                        return e.stop();
                    }
                }, t, null, [ [ 1, 8, 12, 16 ] ]);
            }))();
        }
    }
});