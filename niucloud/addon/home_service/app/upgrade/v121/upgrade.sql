
ALTER TABLE `home_service_order` MODIFY `label_id` varchar(3000) NOT NULL DEFAULT '0' COMMENT '标签ids' AFTER `service_finish_time`;
