<?php
declare(strict_types=1);

namespace addon\home_service\app\api\controller\marketing;

use addon\home_service\app\service\core\marketing\CoreMarketingArtService;
use core\base\BaseApiController;

/**
 * 营销活动「选美术」配置（H5/小程序公开只读）
 */
class ArtStyle extends BaseApiController
{
    public function getConfig()
    {
        $activity = trim((string)$this->request->param('activity', ''));
        $site_id = (int)$this->request->siteId();
        return success((new CoreMarketingArtService())->getConfig($site_id, $activity));
    }
}