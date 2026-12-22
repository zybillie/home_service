-- ----------------------------
-- Table structure for {{prefix}}business_agent
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_agent`;
CREATE TABLE `{{prefix}}business_agent`
(
    `site_id`      int(13) NOT NULL COMMENT '代理ID',
    `level_id`     int(13) NULL DEFAULT 0 COMMENT '等级id',
    `real_name`    varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '实际姓名',
    `password`     varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '用户密码',
    `username`     varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '用户名称',
    `mobile`       varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '联系电话',
    `money`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '余额',
    `domain`       varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '代理域名',
    `saas_num`     int(13) NULL DEFAULT NULL COMMENT 'saas开户数量',
    `is_business`  varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '上传项目',
    `business_num` int(13) NULL DEFAULT NULL COMMENT '数量',
    `request_num`  int(13) NULL DEFAULT NULL COMMENT '请求数量',
    `last_ip`      varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '最后一次登录ip',
    `last_time`    int(10) UNSIGNED NULL DEFAULT 0 COMMENT '最后一次登录时间',
    `over_time`    datetime NULL DEFAULT NULL COMMENT '到期时间',
    `create_time`  int(13) UNSIGNED NULL DEFAULT 0 COMMENT '添加时间',
    `status`       varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '1' COMMENT '状态 1有效0无效',
    `es_plan_id`   int(11) DEFAULT NULL COMMENT 'ES套餐ID',
    `es_group_id`  int(11) DEFAULT NULL COMMENT 'ES分组ID',
    `es_oss`       longtext COMMENT 'ES存储',
    `is_del`       tinyint(3) UNSIGNED NULL DEFAULT 0,
    `delete_time`  int(13) NULL DEFAULT 0 COMMENT '删除时间',
    `update_time`  int(13) NULL DEFAULT 0 COMMENT '更新时间',
    PRIMARY KEY (`site_id`) USING BTREE,
    INDEX          `site_id`(`site_id`, `level_id`, `real_name`, `username`, `mobile`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '代理列表' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_agent_employee
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_agent_employee`;
CREATE TABLE `{{prefix}}business_agent_employee`
(
    `site_id`     int(13) NOT NULL COMMENT '代理ID',
    `level_id`    int(13) NULL DEFAULT 0 COMMENT '等级id',
    `real_name`   varchar(16) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '实际姓名',
    `password`    varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '用户密码',
    `username`    varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '用户名称',
    `mobile`      varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '联系电话',
    `money`       varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '余额',
    `domain`      varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '代理域名',
    `saas_num`    int(13) NULL DEFAULT NULL COMMENT 'saas开户数量',
    `request_num` int(13) NULL DEFAULT NULL COMMENT '请求数量',
    `last_ip`     varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '最后一次登录ip',
    `last_time`   int(10) UNSIGNED NULL DEFAULT 0 COMMENT '最后一次登录时间',
    `over_time`   datetime NULL DEFAULT NULL COMMENT '到期时间',
    `create_time` int(13) UNSIGNED NULL DEFAULT 0 COMMENT '添加时间',
    `status`      varchar(3) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '1' COMMENT '状态 1有效0无效',
    `is_del`      tinyint(3) UNSIGNED NULL DEFAULT 0,
    `delete_time` int(13) NULL DEFAULT 0 COMMENT '删除时间',
    `update_time` int(13) NULL DEFAULT 0 COMMENT '更新时间',
    PRIMARY KEY (`site_id`) USING BTREE,
    INDEX         `site_id`(`site_id`, `level_id`, `username`, `mobile`, `domain`) USING BTREE
) ENGINE = InnoDB CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '员工列表' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_agent_level
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_agent_level`;
CREATE TABLE `{{prefix}}business_agent_level`
(
    `level_id`     smallint(13) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '代理等级ID',
    `site_id`      int(11) NULL DEFAULT NULL COMMENT '站点id',
    `name`         varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '等级名称',
    `logo`         varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '图像',
    `desc`         varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '描述',
    `content`      longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '详情',
    `rate`         int(13) NULL DEFAULT NULL COMMENT '折扣',
    `money`        decimal(13, 2) NULL DEFAULT NULL COMMENT '预存金额',
    `business_num` int(11) NULL DEFAULT 0 COMMENT '上传项目数量-1',
    `is_business`  varchar(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '0' COMMENT '是否允许上传项目',
    `saas_num`     int(13) NULL DEFAULT 0 COMMENT '赠送saas账户数',
    `status`       int(255) NULL DEFAULT NULL COMMENT '状态',
    `sort`         int(13) NULL DEFAULT NULL COMMENT '排序',
    `create_time`  int(10) UNSIGNED NULL DEFAULT 0 COMMENT '添加时间',
    PRIMARY KEY (`level_id`) USING BTREE,
    INDEX          `level_id`(`level_id`, `site_id`, `name`, `status`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 5 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '代理等级' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_agent_log
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_agent_log`;
CREATE TABLE `{{prefix}}business_agent_log`
(
    `id`          int(13) NOT NULL AUTO_INCREMENT COMMENT 'id',
    `agent_id`    int(13) NULL DEFAULT NULL COMMENT '系统用户ID',
    `type`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '类型',
    `value`       varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '记录',
    `create_time` int(13) UNSIGNED NOT NULL DEFAULT 0 COMMENT '添加时间',
    PRIMARY KEY (`id`) USING BTREE,
    INDEX         `id`(`id`, `agent_id`, `type`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 1 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '代理日志' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_project
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_project`;
CREATE TABLE `{{prefix}}business_project`
(
    `project_id`    int(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '项目ID',
    `a_project_id`  int(13) NULL DEFAULT NULL COMMENT '用户项目',
    `name`          varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '名称',
    `desc`          varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '描述',
    `image`         varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '图像',
    `content`       longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '详情',
    `cat_id`        int(11) NULL DEFAULT NULL COMMENT '分类id',
    `price`         decimal(10, 2) NULL DEFAULT NULL COMMENT '价格',
    `r_price`       decimal(10, 2) NULL DEFAULT NULL COMMENT '续费',
    `stock`         int(13) NULL DEFAULT NULL COMMENT '数量',
    `unit`          varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '单位',
    `num`           int(13) NULL DEFAULT NULL COMMENT '数量',
    `is_agent`      int(1) NULL DEFAULT NULL COMMENT '是否代理价格',
    `package_time`  int(13) NULL DEFAULT NULL COMMENT '套餐时间',
    `agent_price`   decimal(10, 2) NULL DEFAULT NULL COMMENT '代理价格',
    `site_group_id` int(11) NULL DEFAULT NULL COMMENT '站点套餐',
    `status`        varchar(1) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '状态',
    `type`          varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '类型',
    `demo_info`     varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '演示地址',
    `auto_url`      varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '交付地址',
    `delivery_type` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '交付方式',
    `delivery_info` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '交付信息',
    `sort`          int(13) NULL DEFAULT NULL COMMENT '排序',
    `create_time`   int(13) UNSIGNED NULL DEFAULT 0 COMMENT '添加时间',
    `delete_time`   int(13) NULL DEFAULT 0 COMMENT '删除时间',
    `update_time`   int(13) NULL DEFAULT 0 COMMENT '更新时间',
    PRIMARY KEY (`project_id`) USING BTREE,
    INDEX           `project_id`(`project_id`, `a_project_id`, `name`, `cat_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 12 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '项目管理' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_project_cat
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_project_cat`;
CREATE TABLE `{{prefix}}business_project_cat`
(
    `cat_id`      int(13) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '创建事件',
    `site_id`     int(11) NULL DEFAULT 0 COMMENT '站点id',
    `name`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '用户账号',
    `desc`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '描述',
    `image`       varchar(500) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '图像',
    `sort`        int(255) NULL DEFAULT 0,
    `create_time` int(13) NULL DEFAULT NULL COMMENT '创建时间',
    `delete_time` int(13) NULL DEFAULT 0 COMMENT '删除时间',
    `update_time` int(13) NULL DEFAULT 0 COMMENT '更新时间',
    PRIMARY KEY (`cat_id`) USING BTREE,
    INDEX         `uid`(`cat_id`, `site_id`, `name`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 5 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '项目分类' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_project_sku
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_project_sku`;
CREATE TABLE `{{prefix}}business_project_sku`
(
    `sku_id`          int(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '项目sku_id',
    `site_id`         int(11) NOT NULL DEFAULT 0 COMMENT '站点id',
    `sku_name`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci  NOT NULL DEFAULT '' COMMENT '商品sku名称',
    `sku_image`       varchar(2000) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT 'sku主图',
    `sku_no`          varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci  NOT NULL DEFAULT '' COMMENT '商品sku编码',
    `project_id`      int(11) NOT NULL DEFAULT 0 COMMENT '商品id',
    `sku_spec_format` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT 'sku规格格式',
    `price`           decimal(10, 2)                                                 NOT NULL DEFAULT 0.00 COMMENT 'sku单价',
    `market_price`    decimal(10, 2)                                                 NOT NULL DEFAULT 0.00 COMMENT '划线价',
    `sale_price`      decimal(10, 2)                                                 NOT NULL DEFAULT 0.00 COMMENT '实际卖价（有活动显示活动价，默认原价）',
    `cost_price`      decimal(10, 2)                                                 NOT NULL DEFAULT 0.00 COMMENT 'sku成本价',
    `stock`           int(11) NOT NULL DEFAULT 0 COMMENT '商品sku库存',
    `weight`          decimal(10, 3)                                                 NOT NULL DEFAULT 0.000 COMMENT '重量（单位kg）',
    `volume`          decimal(10, 3)                                                 NOT NULL DEFAULT 0.000 COMMENT '体积（单位立方米）',
    `sale_num`        int(11) NOT NULL DEFAULT 0 COMMENT '销量',
    `is_default`      tinyint(4) NOT NULL DEFAULT 0 COMMENT '是否默认',
    `member_price`    text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '会员价，json格式，指定会员价，数据结构为：{\"level_1\":\"10.00\",\"level_2\":\"10.00\"}',
    `type`            varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '类型',
    PRIMARY KEY (`sku_id`) USING BTREE,
    INDEX             `idx_goods_sku_is_default`(`is_default`) USING BTREE,
    INDEX             `idx_goods_sku_price`(`price`) USING BTREE,
    INDEX             `idx_goods_sku_sale_price`(`sale_price`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 43 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '商品规格表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Table structure for {{prefix}}business_project_spec
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_project_spec`;
CREATE TABLE `{{prefix}}business_project_spec`
(
    `spec_id`     int(11) NOT NULL AUTO_INCREMENT COMMENT '规格id',
    `site_id`     int(11) NOT NULL DEFAULT 0 COMMENT '站点id',
    `project_id`  int(11) NOT NULL DEFAULT 0 COMMENT '关联项目id',
    `spec_name`   varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NOT NULL DEFAULT '' COMMENT '规格项名称',
    `spec_values` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '规格值名称，多个逗号隔开',
    `type`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '类型',
    PRIMARY KEY (`spec_id`) USING BTREE,
    INDEX         `spec_id`(`spec_id`, `site_id`, `project_id`, `spec_name`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 6 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '商品规格项/值表' ROW_FORMAT = Dynamic;


-- ----------------------------
-- Table structure for {{prefix}}business_package
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_package`;
CREATE TABLE `{{prefix}}business_package`
(
    `package_id`  int(11) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '项目ID',
    `name`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '名称',
    `desc`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '描述',
    `image`       varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '图像',
    `banner`      longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '轮播图',
    `unit`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '单位',
    `num`         int(13) NULL DEFAULT NULL COMMENT '数量',
    `content`     longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '详情',
    `value`       longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '包含套餐',
    `price`       decimal(10, 2) NULL DEFAULT NULL COMMENT '价格',
    `sort`        int(13) NULL DEFAULT NULL COMMENT '排序',
    `create_time` int(13) UNSIGNED NULL DEFAULT 0 COMMENT '添加时间',
    `delete_time` int(13) NULL DEFAULT 0 COMMENT '删除时间',
    `update_time` int(13) NULL DEFAULT 0 COMMENT '更新时间',
    PRIMARY KEY (`package_id`) USING BTREE,
    INDEX         `project_id`(`package_id`, `name`, `unit`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 6 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '套餐管理' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_package_agent
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_package_agent`;
CREATE TABLE `{{prefix}}business_package_agent`
(
    `id`          int(11) NOT NULL AUTO_INCREMENT,
    `site_id`     int(11) NULL DEFAULT NULL COMMENT '代理ID',
    `package_id`  int(11) NULL DEFAULT NULL COMMENT '套餐ID',
    `name`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '名称',
    `desc`        varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '描述',
    `image`       varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '图像',
    `num`         int(13) NULL DEFAULT NULL COMMENT '数量',
    `content`     longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '详情',
    `value`       longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL COMMENT '包含套餐',
    `over_time`   varchar(80) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '套餐到期时间',
    `create_time` int(13) UNSIGNED NULL DEFAULT 0 COMMENT '添加时间',
    `delete_time` int(13) NULL DEFAULT 0 COMMENT '删除时间',
    `update_time` int(13) NULL DEFAULT 0 COMMENT '更新时间',
    PRIMARY KEY (`id`) USING BTREE,
    INDEX         `project_id`(`package_id`, `name`, `site_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 27 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '代理套餐' ROW_FORMAT = DYNAMIC;

-- ----------------------------
-- Table structure for {{prefix}}business_package_agent_item
-- ----------------------------
DROP TABLE IF EXISTS `{{prefix}}business_package_agent_item`;
CREATE TABLE `{{prefix}}business_package_agent_item`
(
    `id`               int(11) NOT NULL AUTO_INCREMENT,
    `site_id`          int(11) NULL DEFAULT NULL,
    `package_agent_id` int(11) NULL DEFAULT NULL COMMENT '关联代理套餐',
    `project_id`       int(11) NULL DEFAULT NULL COMMENT '项目ID',
    `name`             varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT '' COMMENT '名称',
    `unit`             varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '单位',
    `num`              int(13) NULL DEFAULT NULL COMMENT '数量',
    `all_num`          int(13) NULL DEFAULT NULL COMMENT '总数量',
    `use_num`          int(11) NULL DEFAULT 0 COMMENT '抵扣数量',
    `over_time`        varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci NULL DEFAULT NULL COMMENT '到期时间',
    `create_time`      int(13) UNSIGNED NULL DEFAULT 0 COMMENT '添加时间',
    `delete_time`      int(13) NULL DEFAULT 0 COMMENT '删除时间',
    `update_time`      int(13) NULL DEFAULT 0 COMMENT '更新时间',
    PRIMARY KEY (`id`) USING BTREE,
    INDEX              `project_id`(`project_id`, `name`, `package_agent_id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 31 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_general_ci COMMENT = '代理套餐项目' ROW_FORMAT = DYNAMIC;

