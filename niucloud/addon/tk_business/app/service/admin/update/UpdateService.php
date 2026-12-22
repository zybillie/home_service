<?php

// +----------------------------------------------------------------------
// | Author: addon888
// +----------------------------------------------------------------------

namespace addon\tk_business\app\service\admin\update;


use addon\tk_business\app\service\CommonService;
use addon\tk_business\app\service\core\common\CloudService;
use app\service\admin\install\InstallSystemService;
use app\service\core\addon\CoreAddonService;
use core\base\BaseAdminService;
use core\exception\CommonException;
use ZipArchive;

/**
 * 更新服务层
 */
class UpdateService extends BaseAdminService
{
    public function __construct()
    {
        parent::__construct();
    }

    public function doUpdate()
    {
        $info = (new CloudService())->updateVersion();
        if (empty($info)) return [];
        $this->downUpdateFile($info);
        return true;
    }

    public function downUpdateFile($info)
    {
        $url = $info['all_url'];
        $savePath = project_path() . 'niucloud/addon/update_' . $info['addon_key'] . '.zip';
        $fileContent = file_get_contents($url);
        file_put_contents($savePath, $fileContent);
        chmod($savePath, 0755);
        // 压缩文件路径
        $zipPath = $savePath;
        $extractPath = project_path() . 'niucloud/addon/update/code';
        $zip = new ZipArchive;
        if ($zip->open($zipPath) === TRUE) {
            $zip->extractTo($extractPath);
            $zip->close();
        } else {
            throw new CommonException('Failed to extract archive.');
        }
        //设置目录权限
        (new CommonService())->setFolderPermissions($extractPath, 0755);
        (new CommonService())->setFolderPermissions(project_path() . 'niucloud/addon' , 0755);
        (new CommonService())->recursiveCopyAll($extractPath, project_path() . 'niucloud/addon/');
        $sqlupdate = project_path() . 'niucloud/addon/update/sql/update.sql';
        if (file_exists($sqlupdate)) {
            (new CommonService())->executeSql($sqlupdate);
            unlink($sqlupdate);
        }
        if (is_dir($extractPath . '/' . $info['addon_key'] . '/admin')) {
            (new CommonService())->recursiveCopyAll(project_path() . 'niucloud/addon/' . $info['addon_key'] . '/admin/', project_path() . 'admin/src/' . $info['addon_key'] . '/');
        }
//        (new CommonService())->deleteFolder(project_path() . 'niucloud/public/admin/');
        (new CommonService())->recursiveCopyAll(project_path() . 'niucloud/addon/' . $info['addon_key'] . '/compile/admin', project_path() . 'niucloud/public/admin');
        (new CommonService())->recursiveCopyAll(project_path() . 'niucloud/addon/' . $info['addon_key'] . '/compile/wap', project_path() . 'niucloud/public/wap');
        (new InstallSystemService())->install();
        //删掉更新文件
        (new CommonService())->deleteFolder(project_path() . 'niucloud/addon');
        return [];
    }

    public function checkUpdate()
    {
        $addonInfo = (new CoreAddonService())->getAddonConfig('tk_business');
        $versionList = (new CloudService())->versionList($addonInfo['key']);
        $data = [
            'version' => $addonInfo['version'],
            'last_version' => $versionList[0]['version'] ?? '还没有新版本',
            'last_id' => $versionList[0]['id'] ?? '',
            'isupdate' => 0,
            'version_list' => $versionList,
        ];
        $isUpdate = $this->compareVersions($data['version'], $data['last_version']);
        if ($isUpdate == -1) $data['isupdate'] = 1;
        return $data;
    }

    public function compareVersions($version1, $version2)
    {
        $parts1 = explode(".", $version1);
        $parts2 = explode(".", $version2);
        $length = max(count($parts1), count($parts2));
        for ($i = 0; $i < $length; $i++) {
            $part1 = isset($parts1[$i]) ? intval($parts1[$i]) : 0;
            $part2 = isset($parts2[$i]) ? intval($parts2[$i]) : 0;

            if ($part1 < $part2) {
                return -1;
            } elseif ($part1 > $part2) {
                return 1;
            }
        }
        return 0;
    }

}
