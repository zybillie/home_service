-- =====================================================================
-- 家政项目：商品详情对齐（服务流程 service_process / 验收标准 service_standard）
-- 幂等增量脚本：可重复执行，不会重复加列、不会覆盖已填写内容
-- 仅预置 site_id IN (100001, 100002) 的商品，严禁改动 100000 原站
-- =====================================================================

-- 1) service_process 服务流程（TEXT，存 JSON 数组）
SET @col_exists := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'home_service_goods' AND COLUMN_NAME = 'service_process');
SET @ddl := IF(@col_exists = 0,
  'ALTER TABLE home_service_goods ADD COLUMN service_process TEXT NULL COMMENT ''服务流程（JSON数组）'' AFTER additional_manage',
  'SELECT 1');
PREPARE stmt FROM @ddl; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- 2) service_standard 验收标准（TEXT，存 JSON 数组）
SET @col_exists := (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS
  WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'home_service_goods' AND COLUMN_NAME = 'service_standard');
SET @ddl := IF(@col_exists = 0,
  'ALTER TABLE home_service_goods ADD COLUMN service_standard TEXT NULL COMMENT ''验收标准（JSON数组）'' AFTER service_process',
  'SELECT 1');
PREPARE stmt FROM @ddl; EXECUTE stmt; DEALLOCATE PREPARE stmt;

-- 3) 预置示例文案：仅填充为空的记录
-- 100001 万师傅风格：安装维修平台，师傅上门、检测报价、标准化施工
UPDATE home_service_goods SET service_process = '[{"step":1,"title":"在线下单","desc":"选择服务项目与规格，填写上门地址与期望上门时间，一口价商品直接支付，预约商品提交后等待师傅报价。"},{"step":2,"title":"平台派单","desc":"平台根据服务区域与技能匹配认证师傅，师傅接单后主动与您电话确认上门时间。"},{"step":3,"title":"上门检测","desc":"师傅按约定时间上门，出示身份信息，现场检测并确认服务内容与费用明细，明码标价。"},{"step":4,"title":"标准施工","desc":"师傅按平台标准化流程施工，做好现场保护，施工过程关键节点拍照留档。"},{"step":5,"title":"完工验收","desc":"施工完成后现场清理，与您共同验收，确认无误后在订单中完成验收。"},{"step":6,"title":"售后保障","desc":"验收后进入质保期，如有问题可在订单内申请售后，平台客服协助处理。"}]'
WHERE site_id = 100001 AND (service_process IS NULL OR service_process = '');

UPDATE home_service_goods SET service_standard = '[{"item":"持证上岗","standard":"师傅身份信息可查，涉及水电等特种作业须持相应资格证件。"},{"item":"明码标价","standard":"服务前确认收费明细，未经用户同意不得擅自增加收费项目。"},{"item":"现场保护","standard":"施工前对作业区域地面、家具做好防护，完工后清理现场垃圾。"},{"item":"安装牢固","standard":"安装类项目固定牢靠、水平端正，通电通水测试正常，无松动、渗漏。"},{"item":"维修有效","standard":"维修类项目故障排除，设备恢复正常运行，更换配件向用户说明并展示。"},{"item":"拍照留档","standard":"服务前、服务后关键部位拍照上传，便于平台与用户核验。"},{"item":"售后质保","standard":"质保期内出现同一问题，按平台售后规则免费返修或协商处理。"}]'
WHERE site_id = 100001 AND (service_standard IS NULL OR service_standard = '');

-- 100002 轻喜到家风格：直营员工制家政，标准培训、标准化保洁、不满意重做
UPDATE home_service_goods SET service_process = '[{"step":1,"title":"在线预约","desc":"选择服务套餐与上门时段，填写服务地址，支付订单或预约服务。"},{"step":2,"title":"匹配直营服务师","desc":"平台为您匹配经过背景核查、健康体检与标准培训的直营服务师。"},{"step":3,"title":"上门前确认","desc":"服务师上门前与您电话确认时间、地址及重点服务需求。"},{"step":4,"title":"标准化服务","desc":"服务师携带专业工具上门，按区域与流程逐项完成标准化服务。"},{"step":5,"title":"共同验收","desc":"服务结束后与您一起按验收标准逐项检查，确认满意后完成订单。"},{"step":6,"title":"售后回访","desc":"平台进行服务回访，如有不满意可申请返工或售后处理。"}]'
WHERE site_id = 100002 AND (service_process IS NULL OR service_process = '');

UPDATE home_service_goods SET service_standard = '[{"item":"人员标准","standard":"直营员工制，服务师经背景核查、健康体检与岗前培训后上岗。"},{"item":"工具标准","standard":"使用专业分区清洁工具，抹布按区域颜色区分，避免交叉污染。"},{"item":"区域标准","standard":"按客厅、卧室、厨房、卫生间等区域逐项清洁，不留卫生死角。"},{"item":"细节标准","standard":"台面、开关面板、踢脚线、玻璃等细节擦拭干净，无明显污渍与水痕。"},{"item":"物品归位","standard":"服务完成后物品归位，现场整洁，产生的垃圾带走处理。"},{"item":"满意保障","standard":"验收不满意的区域可当场要求补做，平台按售后规则提供返工保障。"}]'
WHERE site_id = 100002 AND (service_standard IS NULL OR service_standard = '');

-- 4) 核心演示商品若缺少购买须知 / 服务时长则补合理展示值（仅兜底，已填写的不覆盖）
UPDATE home_service_goods SET duration = 120
WHERE site_id IN (100001, 100002) AND (duration IS NULL OR duration = 0);

UPDATE home_service_goods SET buy_info = '下单前请确认服务地址与上门时间；服务过程中如需增加服务项目，请与服务人员现场确认后再进行。'
WHERE site_id IN (100001, 100002) AND (buy_info IS NULL OR buy_info = '');
