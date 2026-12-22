<?php

namespace addon\tk_business\app\service\core\platform;
use addon\tk_business\app\service\CoreDbService;
use Exception;

class Dianda extends BasePlatform
{
    protected $config;

    /**
     * @param array $config
     * @return void
     */
    protected function initialize(array $config = [])
    {
        parent::initialize($config);
        $this->config = $config;
    }

    /**
     * 创建项目  account password over_time
     */
    public function createProject($data)
    {
        $db = new CoreDbService($this->config);
        $db->beginTransaction();
        try {
            $token = $this->random(10);
            $random_str = $this->random(12);
            $res = $db->getOne('admin_user', ['un' => $data['account']]);
            if (!$res) {
                //进行admin_user表操作
                $aid = $db->insert('admin_user', [
                    'un' => $data['account'],
                    'pwd' => md5($data['password']),
                    'random_str' => $random_str,
                    'auth_type'=>1,
                    'isadmin'=>1,
                    'createtime' => time()
                ]);
                $db->update('admin_user', ['aid' => $aid], ['id' => $aid]);
                //进行admin表操作
                $db->insert('admin', [
                    'id' => $aid,
                    'token' => $token,
                    'platform' => 'mp,wx,alipay,baidu,toutiao,qq,h5,app',
                    'remote' => '{"type":"2","alioss":{"key":"","secret":"","bucket":"","ossurl":"","url":""},"qiniu":{"accesskey":"","secretkey":"","bucket":"","url":""},"cos":{"appid":"","secretid":"","secretkey":"","bucket":"","local":"","url":""}}',
                    'remotearr'=>'2,3,4',
                    'ali_appcode_choose' => 0,
                    'endtime' => strtotime($data['over_time']),
                    'createtime' => time()
                ]);
            } else {
                $db->update('admin', ['endtime' => strtotime($data['over_time'])], ['id' => $res['id']]);
            }
            $db->commit();
            return $aid;
        } catch (Exception $e) {
            $db->rollBack();
            throw new \think\Exception($e->getMessage());
        }
    }

    /**
     * 续费项目  account over_time
     */
    public function renewalProject($data)
    {
        $db = new CoreDbService($this->config);
        $db->beginTransaction();
        try {
            $res = $db->getOne('admin_user', ['un' => $data['account']]);
            if (!$res) {
               throw new Exception('三方账户异常，请联系管理员');
            } else {
                $db->update('admin', ['endtime' => strtotime($data['over_time'])], ['id' => $res['id']]);
            }
            $db->commit();
        } catch (Exception $e) {
            $db->rollBack();
            throw new \think\Exception($e->getMessage());
        }
    }

    public function random($length, $numeric = false)
    {
        $seed = base_convert(md5(microtime() . $_SERVER['DOCUMENT_ROOT']), 16, $numeric ? 10 : 35);
        $seed = $numeric ? (str_replace('0', '', $seed) . '012340567890') : ($seed . 'zZ' . strtoupper($seed));
        if ($numeric) {
            $hash = '';
        } else {
            $hash = chr(rand(1, 26) + rand(0, 1) * 32 + 64);
            --$length;
        }
        $max = strlen($seed) - 1;
        for ($i = 0; $i < $length; ++$i) {
            $hash .= $seed[mt_rand(0, $max)];
        }
        return $hash;
    }
}