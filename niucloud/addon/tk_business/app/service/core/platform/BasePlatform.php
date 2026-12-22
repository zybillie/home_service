<?php

namespace addon\tk_business\app\service\core\platform;

/**
 * 三方平台项目公共驱动
 */
abstract class BasePlatform extends CommonLoader
{
    /**
     * @var array
     */
    private $config;

    /**
     * 初始化
     * @param array $config
     * @return void
     */
    protected function initialize(array $config = [])
    {
        $this->config = $config;
    }
    abstract protected function createProject($data);
    abstract protected function renewalProject($data);
}
