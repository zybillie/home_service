<?php

namespace addon\home_service\app\upgrade\v111;

use app\model\diy\Diy;

class Upgrade
{

    public function handle()
    {
        $this->handleDiyData();
    }

    /**
     * 处理自定义数据
     * @return void
     * @throws \think\db\exception\DataNotFoundException
     * @throws \think\db\exception\DbException
     * @throws \think\db\exception\ModelNotFoundException
     */
    private function handleDiyData()
    {
        $diy_model = new Diy();
        $field = 'id,value';
        $list = $diy_model->where([['type', '=', 'DIY_HOME_SERVICE_INDEX']])->whereOr([['type', '=', 'DIY_HOME_SERVICE_MEMBER_INDEX']])->field($field)->select()->toArray();

        if (!empty($list)) {
            foreach ($list as $k => $v) {
                $diy_data = json_decode($v['value'], true);


                if (!isset($diy_data['global']['copyright']['textColor'])) {
                    $diy_data['global']['copyright']['textColor'] = '#ccc';
                }
                if (isset($diy_data['global']['topStatusBar']['control'])) {
                    $diy_data['global']['topStatusBar']['control'] = false;
                }

                foreach ($diy_data['value'] as $key => $value){
                    if ($value['componentName'] == 'HomeServiceCarouselSearch' && !isset($diy_data['value'][$key]['position'])){
                        $diy_data['value'][$key]['position'] = 'top_fixed';
                    }
                    if ($value['componentName'] == 'HomeServiceGuarantee'  && !isset($diy_data['value'][$key]['leftImage'])){
                        $diy_data['value'][$key]['leftImage'] = 'addon/home_service/diy/index/phone-cion.png';
                    }
                    if ($value['componentName'] == 'HomeServiceGuarantee'  && !isset($diy_data['value'][$key]['leftText'])){
                        $diy_data['value'][$key]['leftText'] = '12小时内专属回电';
                    }
                    if ($value['componentName'] == 'HomeServiceGuarantee'  && !isset($diy_data['value'][$key]['centerImage'])){
                        $diy_data['value'][$key]['centerImage'] = 'addon/home_service/diy/index/fast-icon.png';
                    }
                    if ($value['componentName'] == 'HomeServiceGuarantee'  && !isset($diy_data['value'][$key]['centerText'])){
                        $diy_data['value'][$key]['centerText'] = '最快36分钟送达';
                    }
                    if ($value['componentName'] == 'HomeServiceGuarantee'  && !isset($diy_data['value'][$key]['rightImage'])){
                        $diy_data['value'][$key]['rightImage'] = 'addon/home_service/diy/index/money-cion.png';
                    }
                    if ($value['componentName'] == 'HomeServiceGuarantee'  && !isset($diy_data['value'][$key]['rightText'])){
                        $diy_data['value'][$key]['rightText'] = '乱收费双倍赔';
                    }
                    if ($value['componentName'] == 'HomeServiceManyGoodsList' && isset($value['list'])){
                        foreach ($value['list'] as $sub_key => $item){
                            unset($diy_data['value'][$key]['list'][$sub_key]['bgUrl']);
                            $diy_data['value'][$key]['list'][$sub_key]['imageLink'] = [
                                [
                                    'bgUrl' => 'addon/home_service/diy/index/diy_img/17606893721f251a0d3b335459f826d8b398e519ad_local.png',
                                    'linkUrl' => [
                                        'name' => ''
                                    ],
                                ]
                            ];

                        }
                    }
                }
                $diy_data = json_encode($diy_data);
                $diy_model->where([['id', '=', $v['id']]])->update(['value' => $diy_data]);
            }
        }

    }

}
