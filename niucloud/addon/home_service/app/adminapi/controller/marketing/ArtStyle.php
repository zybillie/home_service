<?php
declare(strict_types=1);

namespace addon\home_service\app\adminapi\controller\marketing;

use addon\home_service\app\service\core\marketing\CoreMarketingArtService;
use core\base\BaseAdminController;

/**
 * 营销活动「选美术」配置（管理端）
 */
class ArtStyle extends BaseAdminController
{
    public function getConfig()
    {
        $activity = trim((string)$this->request->param('activity', ''));
        $site_id = (int)$this->request->siteId();
        return success((new CoreMarketingArtService())->getConfig($site_id, $activity));
    }

    public function setConfig()
    {
        $site_id = (int)$this->request->siteId();
        $data = $this->request->post();
        if (empty($data)) {
            $data = $this->request->param();
        }
        return success('SUCCESS', (new CoreMarketingArtService())->setConfig($site_id, is_array($data) ? $data : []));
    }
}