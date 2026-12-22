<?php

return [
    'bind' => [

    ],
    'listen' => [
        //代理日志
        'AgentLogAdd' => ['addon\tk_business\app\listener\agent\AgentLogAddListener'],
        'PlatformType' => ['addon\tk_business\app\listener\platform\PlatformListener'],
    ],
    'subscribe' => [
    ],
];