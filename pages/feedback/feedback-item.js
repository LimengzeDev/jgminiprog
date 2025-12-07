Component({
    properties: {
        feedback: {
            type: Object,
            observer: function(e, t, a) {
                console.log("newVal:" + JSON.stringify(e)), "feedbackLog" == e.tab && this.setData({
                    type: "消费",
                    title: "3" == e.feedbackType ? "退款申请" : e.devNo,
                    orderCode: e.orderCode,
                    devNo: e.devNo,
                    createTime: e.createTime,
                    status: "1" == e.status ? "已处理" : "未处理",
                    list: [ {
                        key: "状态",
                        val: "1" == e.status ? "已处理" : "未处理"
                    }, {
                        key: "设备编号",
                        val: e.devNo
                    }, {
                        key: "安装位置",
                        val: e.position
                    }, {
                        key: "会员昵称",
                        val: e.nicnname
                    }, {
                        key: "反馈内容",
                        val: e.content
                    }, {
                        key: "处理结果",
                        val: e.remark
                    }, {
                        key: "处理人",
                        val: e.updateBy
                    }, {
                        key: "记录时间",
                        val: e.createTime
                    }, {
                        key: "处理时间",
                        val: e.updateTime
                    } ]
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
        feedbackConfirm: function(e) {
            wx.navigateTo({
                url: "../feedback/feedback?orderCode=".concat(e.currentTarget.dataset.word[0], "&devNo=").concat(e.currentTarget.dataset.word[1])
            });
        }
    }
});