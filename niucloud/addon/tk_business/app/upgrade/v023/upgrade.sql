ALTER TABLE business_agent
    ADD COLUMN es_plan_id INT(11) NULL DEFAULT 0 COMMENT 'es套餐id',
    ADD COLUMN es_group_id INT(11) NULL DEFAULT 0 COMMENT 'es套餐名称',
    ADD COLUMN es_oss LONGTEXT NULL COMMENT 'es套餐oss';
