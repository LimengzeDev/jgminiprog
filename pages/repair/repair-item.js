Component({
    properties: {
        faultTypeData: {
            type: Object
        },
        record: {
            type: Object,
            observer: function(t, e, a) {
                var d, s = this;
                d = t.faultType.split(",").map(function(t) {
                    var e = s.data.faultTypeData.find(function(e) {
                        return e.dictValue === t;
                    });
                    return e ? e.dictLabel : null;
                }).filter(function(t) {
                    return null !== t;
                }).join("  ");
                var i = "", r = "";
                0 == t.status ? i = "待处理" : 1 == t.status ? i = "已接单" : 2 == t.status && (i = "已处理", 
                r = t.evaluation ? "已评价" : "待评价"), this.setData({
                    type: "报修申请",
                    title: t.prodName + "/" + t.devNo,
                    prodName: t.prodName,
                    devNo: t.devNo,
                    id: t.id,
                    status: r || i,
                    createTime: t.createTime,
                    faultType: d,
                    starId: t.evaluation,
                    list: [ {
                        key: "报修状态",
                        val: i
                    }, {
                        key: "设备编号",
                        val: t.devNo
                    }, {
                        key: "订单编号",
                        hidden: null == t.orderCode,
                        val: t.orderCode
                    }, {
                        key: "设备位置",
                        hidden: null == t.deviceAddress,
                        val: t.deviceAddress
                    }, {
                        key: "运营商",
                        val: t.deptName
                    }, {
                        key: "报修问题",
                        val: d
                    }, {
                        key: "创建时间",
                        val: t.createTime
                    }, {
                        key: "维修人员",
                        hidden: "0" == t.status,
                        val: t.cardNo
                    }, {
                        key: "维修电话",
                        hidden: "0" == t.status,
                        val: t.cardNo
                    }, {
                        key: "评价",
                        hidden: "1" == t.status || "0" == t.status,
                        val: t.evaluation
                    } ],
                    deptId: t.deptId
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
        deptId: "",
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
        starId: "3"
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
        detailConfirm: function(t) {
            wx.navigateTo({
                url: "./repair-detail?id=" + t.currentTarget.dataset.id + "&status=" + this.data.status + "&faultType=" + this.data.faultType
            });
        }
    }
});