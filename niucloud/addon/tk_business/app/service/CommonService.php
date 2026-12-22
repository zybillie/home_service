<?php
// +----------------------------------------------------------------------
// | Author:微信号：gdsm007
// +----------------------------------------------------------------------

namespace addon\tk_business\app\service;

use app\service\admin\sys\SystemService;
use app\service\admin\upgrade\ExecuteSqlTrait;
use app\service\core\addon\WapTrait;
use core\base\BaseAdminService;
use core\exception\AddonException;
use core\exception\CommonException;
use core\util\Terminal;
use RecursiveDirectoryIterator;
use RecursiveIteratorIterator;
use think\db\exception\PDOException;
use think\facade\Db;
use think\facade\Log;
use ZipArchive;

/**
 * 配置信息服务层
 * Class DevtoolService
 * @package addon\tk_devtool\service\core\common
 */
class CommonService extends BaseAdminService
{

    use WapTrait;
    use ExecuteSqlTrait;

    public function __construct()
    {
        parent::__construct();

    }

    public function execute($data, $type = 0)
    {
        $cmdArray = ['npm install', 'npm run build', 'npm run build:h5', 'npm run build:mp-weixin', 'composer install', 'composer update'];
        if ($type == 0) {
            if (!in_array($data['cmd'], $cmdArray)) throw new CommonException('不允许执行的命令');
        }
        $dir = dirname(root_path()) . DIRECTORY_SEPARATOR . $data['path'];
        chdir($dir);
        if ($this->os() == 'linux') {
            if (!function_exists('putenv') || !function_exists('putenv')) return 'Function putenv disabled';
            putenv("PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/root/bin");
        }
        //设置admin文件夹目录
        if ($data['cmd'] == "npm run build") {
            //解决admin打包报错
            $this->deleteAdminProduction();
            $this->setFolderPermissions($dir, 0777);
            $this->setFolderPermissions(dirname(root_path()) . '/niucloud/public/admin', 0777);
        }
        //设置uni-app文件夹目录
        if ($data['cmd'] == "npm run build:h5") {
            $this->setFolderPermissions($dir, 0777);
            $this->setFolderPermissions(dirname(root_path()) . '/niucloud/public/wap', 0777);
            //修改.env.production文件
//            $this->editEnvProductionUniappCli();
        }
        if ($data['cmd'] == "npm run build:mp-weixin") {
            $domain = $_SERVER['HTTP_HOST'];
            $baseUrl = 'https://' . $domain . '/api/';
            $imgUrl = 'https://' . $domain;
            $this->editEnvProductionUniappCli($baseUrl, $imgUrl);
            $this->setFolderPermissions($dir, 0777);
            $this->setFolderPermissions(dirname(root_path()) . '/miniappcli/dist', 0777);
        }
        //执行依赖安装前清除缓存
        if ($data['cmd'] == "npm install") {
            $result = Terminal::execute($dir, 'npm cache clean --force');
            if ($result !== true) {
                throw new CommonException($result);
            }
        }
        //composer命令执行增加环境检测
//        if($data['cmd']=="composer install"||$data['cmd']=="composer update"){
//            $npmStatus = Terminal::execute(root_path(), 'composer -v');
//            if (!$npmStatus) throw new CommonException('composer环境检查异常');
//        }
        $result = Terminal::execute($dir, $data['cmd']);
        if ($result !== true) {
            throw new CommonException($result);
        }
        //还原admin文件夹目录
        if ($data['cmd'] == "npm run build") {
            $this->setFolderPermissions($dir, 0755);
            $this->setFolderPermissions(dirname(root_path()) . '/niucloud/public/admin', 0755);
        }
        //还原uni-app-cli文件夹目录
        if ($data['cmd'] == "npm run build:h5") {
            $this->setFolderPermissions($dir, 0755);
            $this->setFolderPermissions(dirname(root_path()) . '/niucloud/public/wap', 0755);
        }
        if ($data['cmd'] == "npm run build:mp-weixin") {
            $this->setFolderPermissions($dir, 0755);
            $this->setFolderPermissions(dirname(root_path()) . '/miniappcli/dist', 0755);
        }
        return $result;
    }

    public function checkEnv()
    {
        if (!function_exists('putenv') || !function_exists('proc_open') || !function_exists('proc_close')) throw new CommonException('请确保php环境函数proc_open、proc_close未禁用');
        if (!(new SystemService())->checkJob()) throw new CommonException('队列未开启，请修复队列');
        $npmStatus = Terminal::execute(root_path(), 'npm -v');
        if (!$npmStatus) throw new CommonException('npm环境检查异常');
    }

    public function updateAdminPackageJson()
    {
        $admin_npm_file = dirname(root_path()) . DIRECTORY_SEPARATOR . 'admin' . DIRECTORY_SEPARATOR . 'package.json';
        $admin = $this->jsonFileToArray($admin_npm_file);
        $admin['scripts']['build'] = "vite build && node scripts/release.mjs";
        $this->writeArrayToJsonFile($admin, $admin_npm_file);
        return true;
    }

    /**
     * 移动文件
     * 初始admin打包移动文件，uni-app-cli框架构建
     */
    public function moveFile()
    {
        $basedir = root_path() . 'addon' . DIRECTORY_SEPARATOR . 'tk_cloud' . DIRECTORY_SEPARATOR . 'movefile' . DIRECTORY_SEPARATOR;
        $from_admin_dir = $basedir . "admin";
        $from_uniappcli_dir = $basedir . "uni-app";
        $from_miniappcli_dir = $basedir . "miniappcli";
        // 放入的文件
        $rootpath = dirname(root_path()) . DIRECTORY_SEPARATOR;
        $to_admin_dir = $rootpath . "admin";
        $to_uniappcli_dir = $rootpath . "uni-app";
        $to_miniappcli_dir = $rootpath . "miniappcli";
        // 移动admin迁移文件
        if (file_exists($from_admin_dir)) {
            dir_copy($from_admin_dir, $to_admin_dir);
        }
        // 移动uni-app框架文件
        if (file_exists($from_uniappcli_dir)) {
            dir_copy($from_uniappcli_dir, $to_uniappcli_dir);
        }
        // 移动miniappcli框架文件
        if (file_exists($from_miniappcli_dir)) {
            dir_copy($from_miniappcli_dir, $to_miniappcli_dir);
        }
        return true;
    }

    /**
     * 合并admin依赖
     * 兼容前端同
     */
    public function dependadmin()
    {
        $admin_package_dir = root_path() . 'addon' . DIRECTORY_SEPARATOR . 'tk_cloud' . DIRECTORY_SEPARATOR . 'package' . DIRECTORY_SEPARATOR . 'admin-package.json';;
        $toadmin_package_dir = dirname(root_path()) . DIRECTORY_SEPARATOR . 'admin/package.json';
        $admin_package_array = $this->jsonFileToArray($admin_package_dir);
        $toadmin_package_array = $this->jsonFileToArray($toadmin_package_dir);
        if (isset($admin_package_array['dependencies'])) {
            $toadmin_package_array['dependencies'] = array_merge($toadmin_package_array['dependencies'], $admin_package_array['dependencies']);
        }

        if (isset($admin_package_array['devDependencies'])) {
            $toadmin_package_array['devDependencies'] = array_merge($toadmin_package_array['devDependencies'], $admin_package_array['devDependencies']);
        }
        $this->writeArrayToJsonFile($toadmin_package_array, $toadmin_package_dir);
        return true;
    }

    public function deleteAdminProduction()
    {
        $file = dirname(root_path()) . '/admin/.env.production';
        $contents = file_get_contents($file);
        $newContents = str_replace("NODE_ENV = 'production'", '', $contents);
        file_put_contents($file, $newContents);
    }

    public function editEnvProductionUniappCli($baseUrl = '/api/', $imgUrl = '')
    {
        $version = config('version')['version'];
        $file = dirname(root_path()) . '/uni-app/.env.production';
        $content = file_get_contents($file);
        $content = preg_replace('/VITE_APP_BASE_URL=.*/', "VITE_APP_BASE_URL='$baseUrl'", $content);
        $content = preg_replace('/VITE_IMG_DOMAIN=.*/', "VITE_IMG_DOMAIN= '$imgUrl'", $content);
//        $content = preg_replace('/^VITE_SITE_ID = .*/m', "VITE_SITE_ID = '$siteId'", $content);
        $content = preg_replace('/^VITE_APP_VERSION=.*/m', "VITE_APP_VERSION='$version'", $content);
        file_put_contents($file, $content);
    }

    /**
     * 复制文件/文件夹
     * 指定的文件/文件价
     */
    public function recursiveCopy($source, $destination, $allowedFilesAndFolders)
    {
        // 检查并创建目标文件夹
        if (!is_dir($destination)) {
            mkdir($destination);
        }
        // 读取源文件夹中的所有子文件夹和文件
        $files = scandir($source);
        foreach ($files as $file) {
            if ($file != '.' && $file != '..' && $file != 'node_modules') {
                $sourceFile = $source . '/' . $file;
                $destinationFile = $destination . '/' . $file;

                if (!in_array($file, $allowedFilesAndFolders) && is_dir($sourceFile)) {
                    // 文件夹不在允许复制的列表中，递归调用复制函数复制子文件夹
                    $this->recursiveCopy($sourceFile, $destinationFile, $allowedFilesAndFolders);
                    continue;
                }

                if (in_array($file, $allowedFilesAndFolders)) {
                    if (is_dir($sourceFile)) {
                        // 递归调用复制函数复制子文件夹
                        $this->recursiveCopy($sourceFile, $destinationFile, $allowedFilesAndFolders);
                    } else {
                        $folderPath = dirname($sourceFile);
                        $lastSlashPosition = strrpos($folderPath, '/');
                        if ($lastSlashPosition !== false) {
                            $pathlast = substr($folderPath, $lastSlashPosition + 1);
                        }
                        // 复制文件
                        if (in_array($pathlast, $allowedFilesAndFolders)) {
                            copy($sourceFile, $destinationFile);
                        }
                    }
                }
            }
        }

        // 删除空文件夹
        if (count(scandir($destination)) == 2) {
            rmdir($destination);
        }
    }

    /**
     * 删除文件夹
     */
    public function deleteFolder($folderPath)
    {
        if (!is_dir($folderPath)) {
            return;
        }

        $files = array_diff(scandir($folderPath), array('.', '..'));

        foreach ($files as $file) {
            $filePath = $folderPath . '/' . $file;

            if (is_dir($filePath)) {
                $this->deleteFolder($filePath);
            } else {
                unlink($filePath);
            }
        }

        rmdir($folderPath);
    }

    /**
     * 读取json文件转化成数组返回
     * @param $json_file_path //json文件目录
     */
    public function jsonFileToArray(string $json_file_path)
    {
        if (file_exists($json_file_path)) {
            $content_json = @file_get_contents($json_file_path);
            return json_decode($content_json, true);
        } else
            return ["msg" => "文件不存在"];
    }

    /**
     * 读取json文件转化成数组返回
     * @param $json_file_path //json文件目录
     */
    public function writeArrayToJsonFile(array $content, string $file_path)
    {
        $content_json = json_encode($content, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        $result = @file_put_contents($file_path, $content_json);
        if (!$result) {
            throw new CommonException($file_path . '文件不存在或者权限不足');
        }
        return true;
    }

    /**
     * 设置文件夹权限
     */
    public function setFolderPermissions($folderPath, $permission)
    {
        // 设置当前文件夹的权限
        chmod($folderPath, $permission);

        // 打开文件夹，迭代设置其子目录的权限
        $folder = opendir($folderPath);
        while ($file = readdir($folder)) {
            if ($file != '.' && $file != '..') {
                $filePath = $folderPath . '/' . $file;
                // 如果是文件夹，则递归调用此函数设置其权限
                if (is_dir($filePath)) {
                    $this->setFolderPermissions($filePath, $permission);
                }
                // 设置文件权限
                chmod($filePath, $permission);
            }
        }
        closedir($folder);
    }

    /**
     * 获取当前操作系统
     */
    public function os()
    {
        return strtolower(PHP_OS);
    }

    /**
     * 下划线驼峰写法
     */
    public function changeHump($string)
    {
        $string = str_replace('_', ' ', $string); // 将下划线替换为空格
        $string = ucwords($string); // 转换为首字母大写的驼峰写法
        $string = str_replace(' ', '', $string); // 将空格去除
        return $string;
    }

    /**
     * 替换文件里面的内容
     */
    public function oneFileReplaceString($path, $oldstring, $newstring)
    {
        //替换文件内容
        $file = $path;
        $content = file_get_contents($file);
        $search = $oldstring;
        $replace = $newstring;
        $newContent = str_replace($search, $replace, $content);
        file_put_contents($file, $newContent);
    }

    /**
     * 找到文件夹下面的内容并替换
     */
    public function findAndReplaceString($folder, $searchString, $replaceString)
    {
        // 获取文件夹中的所有文件和子文件夹
        $files = scandir($folder);
        foreach ($files as $file) {
            // 忽略当前文件夹（.）和上级文件夹（..）
            if ($file == '.' || $file == '..') {
                continue;
            }
            $path = $folder . '/' . $file;
            // 如果是文件，则检查并替换字符串
            if (is_file($path)) {
                $contents = file_get_contents($path);
                $newContents = str_replace($searchString, $replaceString, $contents);
                // 将替换后的内容写回文件
                file_put_contents($path, $newContents);
            }
            // 如果是文件夹，则递归调用函数
            if (is_dir($path)) {
                $this->findAndReplaceString($path, $searchString, $replaceString);
            }
        }
    }

    /**
     * 压缩指定文件夹
     */
    public function zipFolder($folderPath, $zipName, $outputPath)
    {
        $zip = new ZipArchive();
        $zip->open($outputPath . $zipName, ZipArchive::CREATE | ZipArchive::OVERWRITE);

        // 获取指定目录的文件夹名称
        $baseFolderName = basename($folderPath);

        $files = new RecursiveIteratorIterator(
            new RecursiveDirectoryIterator($folderPath),
            RecursiveIteratorIterator::LEAVES_ONLY
        );

        foreach ($files as $name => $file) {
            if (!$file->isDir()) {
                $filePath = $file->getRealPath();

                // 获取文件相对于指定目录路径的相对路径，并替换反斜杠为正斜杠
                $relativePath = str_replace('\\', '/', substr($filePath, strlen($folderPath)));

                // 将所有文件都添加到压缩文件中，使用相对路径作为文件名，并在最前面添加指定目录的文件夹名称
                $zip->addFile($filePath, $baseFolderName . '/' . $relativePath);
            }
        }
        $zip->close();
    }

    /**
     * 列举指定文件夹的目录树
     */
    public function getFolderStructure($folderPath)
    {
        $structure = array(); // 保存文件夹结构的数组

        // 打开文件夹
        $folder = opendir($folderPath);

        // 循环遍历文件夹中的文件和子文件夹
        while (($file = readdir($folder)) !== false) {
            // 忽略当前文件夹和上级文件夹
            if ($file == '.' || $file == '..') {
                continue;
            }

            // 获取文件或文件夹的完整路径
            $filePath = $folderPath . '/' . $file;

            // 创建节点对象
            $node = array(
                'value' => $file, // 以文件名作为节点的value值
                'label' => $file,
                'children' => array()
            );

            // 如果是文件，则直接将节点添加到结构数组中
            if (is_file($filePath)) {
                $structure[] = $node;
            } // 如果是文件夹，则递归调用函数处理子文件夹，并将结果保存到节点的children属性中
            elseif (is_dir($filePath)) {
                $node['children'] = $this->getFolderStructure($filePath);
                $structure[] = $node;
            }
        }

        // 关闭文件夹
        closedir($folder);

        return $structure;
    }

    public function getUrl()
    {
// 判断当前请求是否使用 HTTPS
        $isSecure = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on';

// 获取当前请求的域名
        $domain = $_SERVER['HTTP_HOST'];

// 根据是否使用 HTTPS 输出相应的链接
        if ($isSecure) {
            $url = 'https://' . $domain;
        } else {
            $url = 'http://' . $domain;
        }
        return $url;
    }

    public static function recursiveCopyAll($source, $destination)
    {
        if (is_file($source)) {
            return copy($source, $destination);
        }

        if (!is_dir($destination)) {
            mkdir($destination, 0755, true);
        }

        $dir = opendir($source);

        while (($file = readdir($dir)) !== false) {
            if ($file == '.' || $file == '..') {
                continue;
            }
            $sourcePath = $source . '/' . $file;
            $destinationPath = $destination . '/' . $file;
            if (is_dir($sourcePath)) {
                self::recursiveCopyAll($sourcePath, $destinationPath);
            } else {
                copy($sourcePath, $destinationPath);
            }
        }
        closedir($dir);
        return true;
    }

    public function executeSqlWithTableCheck($sql_file)
    {
        $sql = file_get_contents($sql_file);
        $prefix = config('database.connections.mysql.prefix');
//        Log::write($prefix . '数据库前缀');
//        $sql = preg_replace("/DROP TABLE IF EXISTS `ddddd`;/i", "", $sql);
        // 执行sql
        $sql = str_replace('{{prefix}}', $prefix, $sql);
        $sql = str_replace('INSERT INTO ', 'INSERT IGNORE INTO ', $sql);
        $sql_arr = parse_sql($sql);
        if (!empty($sql_arr)) {
            Db::startTrans();
            try {
                foreach ($sql_arr as $sql_line) {
                    $sql = trim($sql_line);
                    if (!empty($sql_line)) {
                        $tableName = $this->getTableNameFromSql($sql);
                        // 检查数据表是否存在
                        $tableExists = $this->isTableExists($tableName);
                        if (!$tableExists) {
                            Db::execute($sql);
                        } else {
                            Log::write('数据表存在进入了执行');
                            // 数据表存在，执行更新数据库的SQL语句
                            $newColumns = $this->getColumnsFromSql($sql);
                            Log::write($newColumns);
                            $existingColumns = $this->getExistingColumns($tableName);
                            Log::write($existingColumns);
                          // 添加新的列
                            foreach ($newColumns as $column) {
                                if (!in_array($column, $existingColumns)) {
                                    $column = addslashes($column); // 对列名进行转义
                                    $alterSql = "ALTER TABLE `{$tableName}` ADD COLUMN {$column}";
                                    Log::write($alterSql . '不存在列操作');
                                    Db::execute($alterSql);
                                }
                            }

                         // 删除不存在的列
                            foreach ($existingColumns as $column) {
                                if (!in_array($column, $newColumns)) {
                                    $column = addslashes($column); // 对列名进行转义
                                    $alterSql = "ALTER TABLE `{$tableName}` DROP COLUMN {$column}";
                                    Db::execute($alterSql);
                                }
                            }
                        }
//                        Db::execute($sql); // 修改这一行
                    }
                }
                Db::commit();
                return true;
            } catch (PDOException $e) {
                Db::rollback();
                throw new CommonException($e->getMessage());
            }
        }
        return true;
    }

    public function getColumnsFromSql($sql)
    {
        // 从SQL语句中提取列名
        // 这里只是一个简单的示例，您可以根据实际情况编写更复杂的逻辑
        $matches = [];
        preg_match_all('/`([^`]+)`/', $sql, $matches);
        $columns = $matches[1] ?? [];

        return $columns;
    }

    public function getExistingColumns($tableName)
    {
        // 获取数据表中已存在的列名
        $sql = "SHOW COLUMNS FROM `{$tableName}`";
        $result = Db::query($sql);

        $columns = [];
        foreach ($result as $row) {
            $columns[] = $row['Field'];
        }

        return $columns;
    }

    public function getTableNameFromSql($sql)
    {
        // 从SQL语句中提取数据表名
        // 这里只是一个简单的示例，您可以根据实际情况编写更复杂的逻辑
        $matches = [];
        preg_match('/CREATE TABLE `(.*)`/', $sql, $matches);
        $tableName = $matches[1] ?? '';

        return $tableName;
    }

    public function isTableExists($tableName)
    {
        if (Db::query("SHOW TABLES LIKE '{$tableName}'")) {
            // 表已存在，无需再次创建
            return true;
        }
        return false;
    }

    public static function executeSql(string $sql_file): bool
    {
        $sql_content = file_get_contents($sql_file);

        return true;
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