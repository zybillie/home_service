ALTER TABLE business_project
    ADD COLUMN delivery_info LONGTEXT;
-- ----------------------------
-- Table structure for business_package
-- ----------------------------
DROP TABLE IF EXISTS `business_package`;
CREATE TABLE `business_package`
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
-- Table structure for business_package_agent
-- ----------------------------
DROP TABLE IF EXISTS `business_package_agent`;
CREATE TABLE `business_package_agent`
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
-- Table structure for business_package_agent_item
-- ----------------------------
DROP TABLE IF EXISTS `business_package_agent_item`;
CREATE TABLE `business_package_agent_item`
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

