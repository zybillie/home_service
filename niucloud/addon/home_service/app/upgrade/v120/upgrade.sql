
DROP TABLE IF EXISTS `home_service_intent_order`;
CREATE TABLE `home_service_intent_order` (
    `id`                         INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键id',
    `site_id`                    INT(11)          NOT NULL DEFAULT 0     COMMENT '站点id',
    `order_from`                 VARCHAR(55)      NOT NULL DEFAULT ''    COMMENT '订单来源',
    `order_no`                   VARCHAR(50)      NOT NULL DEFAULT '0'   COMMENT '订单单号',
    `order_id`                   INT(11)          NOT NULL DEFAULT 0     COMMENT '订单id',
    `type`                       VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '项目类型（bid-竞价 buy-一口价）',
    `member_id`                  INT(11)          NOT NULL DEFAULT 0     COMMENT '会员id',
    `out_trade_no`               VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '支付流水号',
    `category_id`                INT(11)          NOT NULL DEFAULT 0     COMMENT '分类id',
    `sub_category_id`            INT(11)          NOT NULL DEFAULT 0     COMMENT '二级分类id',
    `taker_name`                 VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '联系人姓名',
    `taker_mobile`               VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '联系电话',
    `taker_province`             INT(11)          NOT NULL DEFAULT 0     COMMENT '服务省',
    `taker_city`                 INT(11)          NOT NULL DEFAULT 0     COMMENT '服务市',
    `taker_district`             INT(11)          NOT NULL DEFAULT 0     COMMENT '服务区县',
    `taker_address`              VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '服务地址',
    `taker_full_address`         VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '服务详细地址',
    `taker_longitude`            VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '服务地址经度',
    `taker_latitude`             VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '服务地址纬度',
    `special_require`            TEXT             DEFAULT NULL           COMMENT '特殊要求',
    `images`                     LONGTEXT         DEFAULT NULL           COMMENT '图片',
    `service_content`            TEXT             DEFAULT NULL           COMMENT '服务内容',
    `reserve_service_time`       VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '客户希望服务时间',
    `reserve_service_time_stamp` INT(11)          NOT NULL DEFAULT 0     COMMENT '客户希望服务时间戳',
    `bid_count`                  INT(11)          NOT NULL DEFAULT 0     COMMENT '报价人数',
    `price_min`                  DECIMAL(10,2)    NOT NULL DEFAULT 0.00  COMMENT '最小报价',
    `price_max`                  DECIMAL(10,2)    NOT NULL DEFAULT 0.00  COMMENT '最大报价',
    `transaction_price`          DECIMAL(10,2)    NOT NULL DEFAULT 0.00  COMMENT '成交价',
    `technician_id`              INT(11)          NOT NULL DEFAULT 0     COMMENT '技师id',
    `store_id`                   INT(11)          NOT NULL DEFAULT 0     COMMENT '门店id',
    `status`                     VARCHAR(30)      NOT NULL DEFAULT ''    COMMENT '订单状态',
    `refund_no`                  VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '退款编号',
    `refund_status`              VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '退款状态',
    `cancel_time`                INT(11)          NOT NULL DEFAULT 0     COMMENT '取消时间',
    `accept_time`                INT(11)          NOT NULL DEFAULT 0     COMMENT '接单时间',
    `create_time`                INT(11)          NOT NULL DEFAULT 0     COMMENT '创建时间',
    `auto_close_time`            INT(11)          NOT NULL DEFAULT 0     COMMENT '自动关闭时间',
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)意向订单表';

DROP TABLE IF EXISTS `home_service_intent_order_item`;
CREATE TABLE `home_service_intent_order_item` (
    `item_id`        INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键id',
    `site_id`        INT(11)          NOT NULL DEFAULT 0     COMMENT '站点id',
    `intent_id`      INT(11)          NOT NULL DEFAULT 0     COMMENT '意向单id',
    `member_id`      INT(11)          NOT NULL DEFAULT 0     COMMENT '会员id',
    `store_id`       INT(11)          NOT NULL DEFAULT 0     COMMENT '门店id',
    `technician_id`  INT(11)          NOT NULL DEFAULT 0     COMMENT '技师id',
    `out_trade_no`   VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '支付流水号',
    `source`         VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '来源类型（store-门店 technician-技师）',
    `quotation`      DECIMAL(10,2)    NOT NULL DEFAULT 0.00  COMMENT '报价',
    `remark`         VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '备注',
    `status`         VARCHAR(30)      NOT NULL DEFAULT ''    COMMENT '状态',
    `create_time`    INT(11)          NOT NULL DEFAULT 0     COMMENT '创建时间',
    PRIMARY KEY (`item_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)意向订单项表';

DROP TABLE IF EXISTS `home_service_intent_log`;
CREATE TABLE `home_service_intent_log` (
    `id`             INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键id',
    `intent_id`      INT(11)          NOT NULL DEFAULT 0     COMMENT '意向单id',
    `intent_item_id` INT(11)          NOT NULL DEFAULT 0     COMMENT '意向单子项id',
    `site_id`        INT(11)          NOT NULL DEFAULT 0     COMMENT '站点id',
    `action`         VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '操作内容',
    `uid`            INT(11)          NOT NULL DEFAULT 0     COMMENT '操作人id',
    `nick_name`      VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '操作人名称',
    `action_way`     VARCHAR(50)      NOT NULL DEFAULT ''    COMMENT '操作类型（member-买家 user-卖家 system-系统任务）',
    `content`        TEXT                                 COMMENT '内容',
    `action_time`    INT(11)          NOT NULL DEFAULT 0     COMMENT '操作时间',
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)意向单操作记录表';

DROP TABLE IF EXISTS `home_service_intent_special_require`;
CREATE TABLE `home_service_intent_special_require` (
    `id`          INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键id',
    `site_id`     INT(11)          NOT NULL DEFAULT 0     COMMENT '站点id',
    `name`        VARCHAR(255)     NOT NULL DEFAULT ''    COMMENT '需求名称',
    `status`      VARCHAR(30)      NOT NULL DEFAULT '1'   COMMENT '状态',
    `sort`        INT(11)          NOT NULL DEFAULT 0     COMMENT '排序',
    `create_time` INT(11)          NOT NULL DEFAULT 0     COMMENT '创建时间',
    `update_time` INT(11)          NOT NULL DEFAULT 0     COMMENT '更新时间',
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)意向订单特殊需求表';

DROP TABLE IF EXISTS `home_service_city_fare_rule`;
CREATE TABLE `home_service_city_fare_rule` (
    `id`                   INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键id',
    `site_id`              INT(11)          NOT NULL DEFAULT 0       COMMENT '站点id',
    `province_id`          INT(11)          NOT NULL DEFAULT 0       COMMENT '父级省份id',
    `city_id`              VARCHAR(50)      NOT NULL DEFAULT '0'     COMMENT '城市id',
    `base_km`              DECIMAL(10,2)    NOT NULL DEFAULT 0.00    COMMENT '基础公里数',
    `base_price`           DECIMAL(10,2)    NOT NULL DEFAULT 0.00    COMMENT '基础公里价格',
    `extra_price_per_km`   DECIMAL(10,2)    NOT NULL DEFAULT 0.00    COMMENT '额外每公里价格',
    `create_time`          INT(11)          NOT NULL DEFAULT 0       COMMENT '创建时间',
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)城市车费规则表';

DROP TABLE IF EXISTS `home_service_technician_fare_rule`;
CREATE TABLE `home_service_technician_fare_rule` (
    `id`                 INT(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键id',
    `site_id`            INT(11)          NOT NULL DEFAULT 0       COMMENT '站点id',
    `technician_id`      INT(11)          NOT NULL DEFAULT 0       COMMENT '技师id',
    `base_km`            DECIMAL(10,2)    NOT NULL DEFAULT 0.00    COMMENT '基础公里数',
    `base_price`         DECIMAL(10,2)    NOT NULL DEFAULT 0.00    COMMENT '基础公里价格',
    `extra_price_per_km` DECIMAL(10,2)    NOT NULL DEFAULT 0.00    COMMENT '超过基础公里后的每公里价格',
    `create_time`        INT(11)          NOT NULL DEFAULT 0       COMMENT '创建时间',
    PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)技师车费规则表';

ALTER TABLE `home_service_goods_category` ADD COLUMN `special_require` TEXT DEFAULT NULL COMMENT '特殊要求';

ALTER TABLE `home_service_goods_category` ADD COLUMN `is_select_technician` INT(11) NOT NULL DEFAULT '0' COMMENT '是否支持选择技师';

ALTER TABLE `home_service_technician` ADD COLUMN `sex` TINYINT(3) NOT NULL DEFAULT '0' COMMENT '性别 0:未知 1:男 2:女';

ALTER TABLE `home_service_technician` ADD COLUMN `age` INT(11) NOT NULL DEFAULT '0' COMMENT '年龄';

ALTER TABLE `home_service_technician` ADD COLUMN `id_number` VARCHAR(20) NOT NULL DEFAULT '' COMMENT '身份证号码';

ALTER TABLE `home_service_technician` ADD COLUMN `fare_type` VARCHAR(20) NOT NULL DEFAULT '' COMMENT '车费设置 one_way: 单程  round_trip:往返 free:免费';

ALTER TABLE `home_service_technician` ADD COLUMN `nation` TINYINT(3) NOT NULL DEFAULT '0' COMMENT '民族';

ALTER TABLE `home_service_technician` ADD COLUMN `edu` TINYINT(3) NOT NULL DEFAULT '0' COMMENT '学历';

ALTER TABLE `home_service_technician_application` ADD COLUMN `sex` TINYINT(3) NOT NULL DEFAULT '0' COMMENT '性别 0:未知 1:男 2:女';

ALTER TABLE `home_service_technician_application` ADD COLUMN `age` INT(11) NOT NULL DEFAULT '0' COMMENT '年龄';

ALTER TABLE `home_service_technician_application` ADD COLUMN `nation` TINYINT(3) NOT NULL DEFAULT '0' COMMENT '民族';

ALTER TABLE `home_service_technician_application` ADD COLUMN `edu` TINYINT(3) NOT NULL DEFAULT '0' COMMENT '学历';

ALTER TABLE `home_service_technician_application` ADD COLUMN `intro` VARCHAR(500) NOT NULL DEFAULT '' COMMENT '简介';

ALTER TABLE `home_service_goods` ADD COLUMN `duration` INT(11) NOT NULL DEFAULT '0' COMMENT '服务时长';

ALTER TABLE `home_service_order` ADD COLUMN `fare_money` DECIMAL(10,2) NOT NULL DEFAULT '0.00' COMMENT '车费';

ALTER TABLE `home_service_order` ADD COLUMN `duration` INT(11) NOT NULL DEFAULT '0' COMMENT '服务时长';

ALTER TABLE `home_service_order` ADD COLUMN `is_intent` INT(11) NOT NULL DEFAULT '0' COMMENT '是否一键下单 0:否 1:是';
