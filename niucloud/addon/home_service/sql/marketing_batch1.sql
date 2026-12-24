-- 家政 home_service 第一批营销后端增量 SQL（幂等，可重复执行）
-- 拼团 4 张表 + 抽奖 3 张表 + home_service_order 扩展 3 列
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `home_service_pintuan` (
  `pintuan_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '拼团活动id',
  `site_id` int NOT NULL DEFAULT 0 COMMENT '站点id',
  `pintuan_name` varchar(255) NOT NULL DEFAULT '' COMMENT '活动名称',
  `goods_id` int NOT NULL DEFAULT 0 COMMENT '商品id',
  `pintuan_num` int NOT NULL DEFAULT 2 COMMENT '成团人数',
  `pintuan_time` int NOT NULL DEFAULT 24 COMMENT '成团有效小时数',
  `pintuan_price` decimal(10,2) NOT NULL DEFAULT 0.00 COMMENT '展示最低拼团价',
  `buy_num` int NOT NULL DEFAULT 0 COMMENT '每人限购 0不限',
  `is_single_buy` tinyint NOT NULL DEFAULT 1 COMMENT '是否允许单独购买',
  `is_virtual_buy` tinyint NOT NULL DEFAULT 0 COMMENT '超时虚拟成团',
  `is_promotion` tinyint NOT NULL DEFAULT 0 COMMENT '团长优惠',
  `start_time` int NOT NULL DEFAULT 0 COMMENT '开始时间',
  `end_time` int NOT NULL DEFAULT 0 COMMENT '结束时间',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '0未开始 1进行中 2已结束 -1已关闭',
  `group_num` int NOT NULL DEFAULT 0 COMMENT '开团数',
  `success_group_num` int NOT NULL DEFAULT 0 COMMENT '成团数',
  `order_num` int NOT NULL DEFAULT 0 COMMENT '拼团订单数',
  `remark` varchar(500) NOT NULL DEFAULT '' COMMENT '备注',
  `create_time` int NOT NULL DEFAULT 0,
  `update_time` int NOT NULL DEFAULT 0,
  `delete_time` int NOT NULL DEFAULT 0,
  PRIMARY KEY (`pintuan_id`),
  KEY `idx_site_id` (`site_id`),
  KEY `idx_goods_id` (`goods_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)拼团活动表';

CREATE TABLE IF NOT EXISTS `home_service_pintuan_goods` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `site_id` int NOT NULL DEFAULT 0 COMMENT '站点id',
  `pintuan_id` int NOT NULL DEFAULT 0 COMMENT '拼团活动id',
  `goods_id` int NOT NULL DEFAULT 0 COMMENT '商品id',
  `sku_id` int NOT NULL DEFAULT 0 COMMENT 'sku id',
  `price` decimal(10,2) NOT NULL DEFAULT 0.00 COMMENT '原价',
  `pintuan_price` decimal(10,2) NOT NULL DEFAULT 0.00 COMMENT '拼团价',
  `promotion_price` decimal(10,2) NOT NULL DEFAULT 0.00 COMMENT '团长价',
  PRIMARY KEY (`id`),
  KEY `idx_pintuan_id` (`pintuan_id`),
  KEY `idx_site_id` (`site_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)拼团商品SKU价格表';

CREATE TABLE IF NOT EXISTS `home_service_pintuan_group` (
  `group_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '团id',
  `site_id` int NOT NULL DEFAULT 0 COMMENT '站点id',
  `pintuan_id` int NOT NULL DEFAULT 0 COMMENT '拼团活动id',
  `goods_id` int NOT NULL DEFAULT 0 COMMENT '商品id',
  `head_id` int NOT NULL DEFAULT 0 COMMENT '团长member_id',
  `head_nickname` varchar(255) NOT NULL DEFAULT '' COMMENT '团长昵称',
  `head_avatar` varchar(1000) NOT NULL DEFAULT '' COMMENT '团长头像',
  `pintuan_num` int NOT NULL DEFAULT 2 COMMENT '需成团人数',
  `pintuan_count` int NOT NULL DEFAULT 0 COMMENT '已参团人数(已支付)',
  `start_time` int NOT NULL DEFAULT 0 COMMENT '开团时间',
  `end_time` int NOT NULL DEFAULT 0 COMMENT '成团截止时间',
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '0待成团/未支付 1拼团失败 2组团中 3拼团成功',
  `is_virtual_buy` tinyint NOT NULL DEFAULT 0 COMMENT '超时虚拟成团',
  `create_time` int NOT NULL DEFAULT 0,
  `update_time` int NOT NULL DEFAULT 0,
  PRIMARY KEY (`group_id`),
  KEY `idx_site_id` (`site_id`),
  KEY `idx_pintuan_id` (`pintuan_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)拼团开团表';

CREATE TABLE IF NOT EXISTS `home_service_pintuan_order` (
  `id` int unsigned NOT NULL AUTO_INCREMENT,
  `site_id` int NOT NULL DEFAULT 0 COMMENT '站点id',
  `pintuan_id` int NOT NULL DEFAULT 0 COMMENT '拼团活动id',
  `group_id` int NOT NULL DEFAULT 0 COMMENT '团id',
  `order_id` int NOT NULL DEFAULT 0 COMMENT '订单id',
  `order_no` varchar(50) NOT NULL DEFAULT '' COMMENT '订单编号',
  `goods_id` int NOT NULL DEFAULT 0 COMMENT '商品id',
  `sku_id` int NOT NULL DEFAULT 0 COMMENT 'sku id',
  `member_id` int NOT NULL DEFAULT 0 COMMENT '会员id',
  `head_id` int NOT NULL DEFAULT 0 COMMENT '团长member_id',
  `pintuan_price` decimal(10,2) NOT NULL DEFAULT 0.00 COMMENT '拼团价',
  `pintuan_status` tinyint NOT NULL DEFAULT 0 COMMENT '0待支付 1拼团失败 2组团中 3拼团成功',
  `create_time` int NOT NULL DEFAULT 0,
  `update_time` int NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `idx_site_id` (`site_id`),
  KEY `idx_order_id` (`order_id`),
  KEY `idx_group_id` (`group_id`),
  KEY `idx_member_id` (`member_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)拼团订单表';

CREATE TABLE IF NOT EXISTS `home_service_lottery` (
  `lottery_id` int unsigned NOT NULL AUTO_INCREMENT COMMENT '抽奖活动id',
  `site_id` int NOT NULL DEFAULT 0 COMMENT '站点id',
  `lottery_name` varchar(255) NOT NULL DEFAULT '' COMMENT '活动名称',
  `cover` varchar(1000) NOT NULL DEFAULT '' COMMENT '封面',
  `description` text COMMENT '活动说明',
  `start_time` int NOT NULL DEFAULT 0,
  `end_time` int NOT NULL DEFAULT 0,
  `status` tinyint NOT NULL DEFAULT 0 COMMENT '0未开始 1进行中 2已结束 -1已关闭',
  `cost_points` int NOT NULL DEFAULT 0 COMMENT '每次消耗积分 0免费',
  `free_num` int NOT NULL DEFAULT 1 COMMENT '每人免费次数',
  `join_type` tinyint NOT NULL DEFAULT 0 COMMENT '0总共次数 1每日次数',
  `join_frequency` int NOT NULL DEFAULT 3 COMMENT '每人可抽次数',
  `winning_rate` decimal(5,2) NOT NULL DEFAULT 100.00 COMMENT '综合中奖率0-100',
  `no_winning_desc` varchar(255) NOT NULL DEFAULT '谢谢参与' COMMENT '未中奖文案',
  `no_winning_img` varchar(1000) NOT NULL DEFAULT '' COMMENT '未中奖图片',
  `is_show_winner` tinyint NOT NULL DEFAULT 1 COMMENT '展示中奖轮播',
  `join_num` int NOT NULL DEFAULT 0 COMMENT '参与次数',
  `winning_num` int NOT NULL DEFAULT 0 COMMENT '中奖次数',
  `create_time` int NOT NULL DEFAULT 0,
  `update_time` int NOT NULL DEFAULT 0,
  `delete_time` int NOT NULL DEFAULT 0,
  PRIMARY KEY (`lottery_id`),
  KEY `idx_site_id` (`site_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)幸运抽奖活动表';

CREATE TABLE IF NOT EXISTS `home_service_lottery_award` (
  `award_id` int unsigned NOT NULL AUTO_INCREMENT,
  `site_id` int NOT NULL DEFAULT 0,
  `lottery_id` int NOT NULL DEFAULT 0,
  `award_name` varchar(255) NOT NULL DEFAULT '' COMMENT '奖品名称',
  `award_img` varchar(1000) NOT NULL DEFAULT '' COMMENT '奖品图片',
  `award_type` tinyint NOT NULL DEFAULT 0 COMMENT '0谢谢参与 1积分 2余额 3优惠券',
  `relate_id` int NOT NULL DEFAULT 0 COMMENT '关联home_service_coupon.id',
  `point` int NOT NULL DEFAULT 0 COMMENT '积分值',
  `balance` decimal(10,2) NOT NULL DEFAULT 0.00 COMMENT '余额(元)',
  `award_num` int NOT NULL DEFAULT 0 COMMENT '总库存',
  `remaining_num` int NOT NULL DEFAULT 0 COMMENT '剩余库存',
  `receive_num` int NOT NULL DEFAULT 0 COMMENT '已发出数',
  `award_weight` int NOT NULL DEFAULT 0 COMMENT '权重',
  `sort` int NOT NULL DEFAULT 0,
  `create_time` int NOT NULL DEFAULT 0,
  `update_time` int NOT NULL DEFAULT 0,
  PRIMARY KEY (`award_id`),
  KEY `idx_lottery_id` (`lottery_id`),
  KEY `idx_site_id` (`site_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)幸运抽奖奖品表';

CREATE TABLE IF NOT EXISTS `home_service_lottery_record` (
  `record_id` int unsigned NOT NULL AUTO_INCREMENT,
  `site_id` int NOT NULL DEFAULT 0,
  `lottery_id` int NOT NULL DEFAULT 0,
  `lottery_name` varchar(255) NOT NULL DEFAULT '',
  `member_id` int NOT NULL DEFAULT 0,
  `member_nickname` varchar(255) NOT NULL DEFAULT '',
  `member_avatar` varchar(1000) NOT NULL DEFAULT '',
  `cost_points` int NOT NULL DEFAULT 0,
  `is_winning` tinyint NOT NULL DEFAULT 0,
  `award_id` int NOT NULL DEFAULT 0,
  `award_name` varchar(255) NOT NULL DEFAULT '',
  `award_img` varchar(1000) NOT NULL DEFAULT '',
  `award_type` tinyint NOT NULL DEFAULT 0,
  `award_value` varchar(255) NOT NULL DEFAULT '' COMMENT '奖品文案',
  `is_receive` tinyint NOT NULL DEFAULT 0,
  `receive_time` int NOT NULL DEFAULT 0,
  `create_time` int NOT NULL DEFAULT 0,
  PRIMARY KEY (`record_id`),
  KEY `idx_lottery_id` (`lottery_id`),
  KEY `idx_member_id` (`member_id`),
  KEY `idx_site_id` (`site_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='(上门家政)幸运抽奖记录表';

-- home_service_order 扩展（幂等）
SET @c := (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'home_service_order' AND COLUMN_NAME = 'activity_type');
SET @s := IF(@c = 0, 'ALTER TABLE `home_service_order` ADD COLUMN `activity_type` VARCHAR(32) NOT NULL DEFAULT '''' COMMENT ''营销活动类型 pintuan/seckill''', 'SELECT 1');
PREPARE st FROM @s; EXECUTE st; DEALLOCATE PREPARE st;
SET @c := (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'home_service_order' AND COLUMN_NAME = 'activity_id');
SET @s := IF(@c = 0, 'ALTER TABLE `home_service_order` ADD COLUMN `activity_id` INT NOT NULL DEFAULT 0 COMMENT ''营销活动id''', 'SELECT 1');
PREPARE st FROM @s; EXECUTE st; DEALLOCATE PREPARE st;
SET @c := (SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'home_service_order' AND COLUMN_NAME = 'group_id');
SET @s := IF(@c = 0, 'ALTER TABLE `home_service_order` ADD COLUMN `group_id` INT NOT NULL DEFAULT 0 COMMENT ''拼团团id''', 'SELECT 1');
PREPARE st FROM @s; EXECUTE st; DEALLOCATE PREPARE st;
