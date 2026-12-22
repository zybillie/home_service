<?php

namespace addon\tk_business\app\service\core\platform;
use addon\tk_business\app\service\CoreDbService;
use Exception;

/**
 * 全端云对接
 */
class Qdy extends BasePlatform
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
            $res = $db->getOne('admin', ['username' => $data['account']]);
            if (!$res) {
                //不存在用户进行用户创建
                $uid = $db->insert('admin', [
                    'username' => $data['account'],
                    'password' => md5($data['password']),
                    'group' => 1,
                    'email'=>'business@agent.com',
                    'mobile'=>$data['account'],
                    'realname' => $data['account'],
                    'status'=>1,
                ]);
            }else{
                $uid=$res['uid'];
            }
            //进行站点创建
            $id=$db->insert('applet', [
                'name' => $data['account'],
                'thumb' => '/image/default_logo.png',
                'adminid'=>$uid,
                'dateline'=>time(),
                'create_time'=>time(),
                'end_time'=>strtotime($data['over_time']),
                'type'=>'a:1:{i:0;s:1:"0";}'
            ]);
            //查询关联套餐
            $programmeInfo=$db->getOne('applet_solution', ['id' => $this->config['programme_id']]);
           if($programmeInfo){
               $rule_ids=json_decode($programmeInfo['solution_rule'],true)['rule_ids'];
               $rule_ids=json_encode($rule_ids);
           }else{
               $rule_ids='[1,2,3,4,13,6,14,15,204,249,16,17,212,19,20,21,27,31,32,33,34,229,63,64,65,69,70,66,67,68,51,52,240,158,214,217,71,72,73,74,213,216,75,36,37,38,304,305,45,111,112,113,114,115,116,117,44,46,280,281,282,283,233,234,236]';
           }
            //进行站点默认设置
            $db->insert('base', [
                'uniacid' => $id,
                'name' => $data['account'],
                'banner' => '/image/default_applet_bg.png',
                'logo'=>'/image/default_logo.png',
                'use_remote'=>2,
                'base_color'=>'#ffffff',
                'color_bar'=>'CCCCCC',
                'tabbar_tca'=>'FF4444',
                'config'=>'a:4:{s:5:"commA";s:1:"0";s:6:"commAs";s:1:"0";s:5:"commP";s:1:"0";s:6:"commPs";s:1:"0";}',
                'sharejf'=>0,
                'sharexz'=>0,
                'tabbar_new'=>'a:4:{i:0;s:176:"a:5:{s:11:"tabbar_name";s:6:"首页";s:10:"tabbar_url";s:18:"/pages/index/index";s:15:"tabbar_linktype";s:4:"page";s:6:"tabbar";i:2;s:13:"tabimginput_1";s:14:"icon-x-shouye5";}";i:1;s:206:"a:5:{s:11:"tabbar_name";s:12:"商品分类";s:10:"tabbar_url";s:41:"/pages/catelist/catelist?type=showProMore";s:15:"tabbar_linktype";s:4:"page";s:6:"tabbar";i:2;s:13:"tabimginput_1";s:14:"icon-x-caidan4";}";i:2;s:172:"a:5:{s:11:"tabbar_name";s:9:"购物车";s:10:"tabbar_url";s:14:"/pages/gwc/gwc";s:15:"tabbar_linktype";s:4:"page";s:6:"tabbar";i:2;s:13:"tabimginput_1";s:11:"icon-x-gwc1";}";i:3;s:192:"a:5:{s:11:"tabbar_name";s:12:"个人中心";s:10:"tabbar_url";s:28:"/pages/usercenter/usercenter";s:15:"tabbar_linktype";s:4:"page";s:6:"tabbar";i:2;s:13:"tabimginput_1";s:13:"icon-x-geren1";}";}',
                'tabnum_new'=>4,
                'remote_size'=>1,
            ]);
            //进行站点权限设置
            $db->insert('applet_setting', [
                'uniacid' => $id,
                //请修改为你对接的插件
                'plugin_info'=>'{"plugin_info_add":[{"plugin_rule_id":"280","value":-1},{"plugin_rule_id":"357","value":-1}],"plat_info_add":["0"],"has_change_plugin":1}',
                //请修改为你即将对接权限
                'base_rule_ids'=>$rule_ids,
                'programme_id'=>31,
                ]);
            //设置默认首页模板
            $db->insert('diypage', [
                'uniacid' => $id,
                'tpl_name' => '首页',
                'page' => 'a:81:{s:10:"background";s:7:"#f1f1f1";s:13:"topbackground";s:7:"#ffffff";s:8:"topcolor";s:1:"1";s:9:"styledata";s:1:"0";s:5:"title";s:21:"小程序页面标题";s:4:"name";s:6:"首页";s:10:"visitlevel";a:2:{s:6:"member";s:0:"";s:10:"commission";s:0:"";}s:11:"is_redirect";s:1:"0";s:9:"headstyle";s:1:"2";s:10:"headtypebg";i:1;s:15:"headbackground1";s:7:"#ffffff";s:15:"headbackground2";s:7:"#ffffff";s:12:"headbgrepeat";s:6:"repeat";s:15:"headbgpositiony";s:3:"top";s:15:"headbgpositionx";s:4:"left";s:10:"headbgsize";s:1:"0";s:11:"headbgsizew";s:2:"20";s:11:"headbgsizeh";s:2:"50";s:9:"headfixed";i:1;s:7:"headpad";s:2:"10";s:8:"headline";i:1;s:10:"head1_left";i:0;s:20:"head1_left_wordcolor";s:7:"#333333";s:19:"head1_left_wordbold";s:6:"normal";s:19:"head1_left_wordsize";s:2:"13";s:15:"head1_left_ssbg";s:7:"#ffffff";s:19:"head1_left_ssborder";s:7:"#e1e2ea";s:18:"head1_left_sswidth";s:3:"110";s:19:"head1_left_ssradius";s:2:"30";s:18:"head1_left_ssalign";s:4:"left";s:12:"head1_center";i:0;s:22:"head1_center_wordcolor";s:7:"#333333";s:21:"head1_center_wordbold";s:6:"normal";s:21:"head1_center_wordsize";s:2:"13";s:17:"head1_center_ssbg";s:7:"#ffffff";s:21:"head1_center_ssborder";s:7:"#e1e2ea";s:20:"head1_center_sswidth";s:3:"110";s:21:"head1_center_ssradius";s:2:"30";s:20:"head1_center_ssalign";s:4:"left";s:11:"head1_right";i:0;s:21:"head1_right_wordcolor";s:7:"#333333";s:20:"head1_right_wordbold";s:6:"normal";s:20:"head1_right_wordsize";s:2:"13";s:16:"head1_right_ssbg";s:7:"#ffffff";s:20:"head1_right_ssborder";s:7:"#e1e2ea";s:19:"head1_right_sswidth";s:3:"110";s:20:"head1_right_ssradius";s:2:"30";s:19:"head1_right_ssalign";s:4:"left";s:10:"head2_left";i:0;s:20:"head2_left_wordcolor";s:7:"#333333";s:19:"head2_left_wordbold";s:6:"normal";s:19:"head2_left_wordsize";s:2:"13";s:15:"head2_left_ssbg";s:7:"#ffffff";s:19:"head2_left_ssborder";s:7:"#e1e2ea";s:18:"head2_left_sswidth";s:3:"110";s:19:"head2_left_ssradius";s:2:"30";s:18:"head2_left_ssalign";s:4:"left";s:12:"head2_center";i:0;s:22:"head2_center_wordcolor";s:7:"#333333";s:21:"head2_center_wordbold";s:6:"normal";s:21:"head2_center_wordsize";s:2:"13";s:17:"head2_center_ssbg";s:7:"#ffffff";s:21:"head2_center_ssborder";s:7:"#e1e2ea";s:20:"head2_center_sswidth";s:3:"110";s:21:"head2_center_ssradius";s:2:"30";s:20:"head2_center_ssalign";s:4:"left";s:11:"head2_right";i:0;s:21:"head2_right_wordcolor";s:7:"#333333";s:20:"head2_right_wordbold";s:6:"normal";s:20:"head2_right_wordsize";s:2:"13";s:16:"head2_right_ssbg";s:7:"#ffffff";s:20:"head2_right_ssborder";s:7:"#e1e2ea";s:19:"head2_right_sswidth";s:3:"110";s:20:"head2_right_ssradius";s:2:"30";s:19:"head2_right_ssalign";s:4:"left";s:13:"show_vip_type";i:1;s:7:"novisit";a:0:{}s:6:"footid";i:21;s:11:"card_radius";s:2:"10";s:8:"card_pad";s:1:"5";s:11:"is_cardtype";s:1:"0";}',
                'items' => 'a:5:{s:14:"M1720062761560";a:4:{s:4:"icon";s:29:"/image/diyimg/diy_contact.png";s:6:"params";a:16:{s:10:"moduleshow";i:1;s:10:"moduletype";s:13:"1,2,3,4,5,6,8";s:9:"styledata";s:1:"1";s:6:"repeat";s:9:"no-repeat";s:9:"positionx";s:4:"left";s:9:"positiony";s:3:"top";s:4:"size";s:1:"2";s:13:"backgroundimg";s:51:"/diypage/resource/images/diypage/default/com_bg.png";s:3:"src";s:49:"/diypage/resource/images/diypage/default/qyxx.png";s:3:"ewm";s:0:"";s:5:"title";s:19:"公司/企业名称";s:5:"label";s:15:"创新型企业";s:3:"tel";s:14:"0513-8888-8888";s:2:"qq";s:0:"";s:7:"address";s:24:"北京市东城区188号";s:5:"intro";s:72:"我们始终坚持以质量求生存，以信誉求发展的经营理念";}s:5:"style";a:13:{s:5:"sizew";s:2:"20";s:5:"sizeh";s:2:"20";s:10:"background";s:7:"#ffffff";s:2:"mt";s:1:"0";s:7:"padding";s:3:"105";s:10:"paddingtop";s:2:"10";s:11:"paddingleft";s:1:"0";s:9:"boxborder";s:1:"0";s:13:"backgroundtop";s:7:"#ED463F";s:5:"color";s:7:"#333333";s:8:"showcard";i:0;s:7:"topcard";s:1:"0";s:10:"bottomcard";s:1:"1";}s:2:"id";s:7:"contact";}s:14:"M1720062748959";a:5:{s:3:"max";s:1:"1";s:4:"icon";s:32:"/image/diyimg/diy_personlist.png";s:6:"params";a:9:{s:10:"moduleshow";i:1;s:10:"moduletype";s:13:"1,2,3,4,5,6,8";s:9:"styledata";s:1:"0";s:6:"repeat";s:6:"repeat";s:9:"positionx";s:4:"left";s:9:"positiony";s:3:"top";s:4:"size";s:1:"0";s:13:"backgroundimg";s:0:"";s:8:"cardtype";s:1:"1";}s:5:"style";a:11:{s:10:"background";s:7:"#f1f1f1";s:5:"sizew";s:2:"20";s:5:"sizeh";s:2:"20";s:2:"mt";s:2:"10";s:3:"pdw";s:1:"0";s:3:"pdh";s:2:"10";s:9:"boxborder";s:1:"0";s:12:"avatarborder";s:1:"3";s:7:"topcard";s:1:"1";s:10:"bottomcard";s:1:"1";s:8:"showcard";i:0;}s:2:"id";s:9:"cardshare";}s:14:"M1720063367723";a:5:{s:4:"icon";s:26:"/image/diyimg/diy_menu.png";s:6:"params";a:10:{s:10:"moduleshow";i:1;s:10:"moduletype";s:13:"1,2,3,4,5,6,8";s:9:"styledata";s:1:"0";s:6:"repeat";s:6:"repeat";s:9:"positionx";s:4:"left";s:9:"positiony";s:3:"top";s:4:"size";s:1:"0";s:13:"backgroundimg";s:0:"";s:7:"picicon";s:1:"1";s:8:"textshow";s:1:"1";}s:5:"style";a:18:{s:8:"navstyle";s:6:"radius";s:10:"background";s:7:"#ffffff";s:6:"rownum";s:1:"4";s:8:"showtype";s:1:"0";s:7:"pagenum";s:1:"8";s:7:"showdot";s:1:"0";s:7:"padding";s:2:"15";s:11:"paddingleft";s:1:"0";s:2:"mt";s:2:"10";s:5:"sizew";s:2:"20";s:5:"sizeh";s:2:"20";s:7:"wordsfz";s:2:"13";s:6:"iconfz";s:2:"33";s:9:"iconcolor";s:7:"#434343";s:8:"imgwidth";s:2:"40";s:8:"showcard";i:0;s:7:"topcard";s:1:"1";s:10:"bottomcard";s:1:"1";}s:4:"data";a:4:{s:14:"C1720063367724";a:8:{s:6:"imgurl";s:68:"/solution/28/image/693/20240704/9c6a07511d47acac523522af57314689.png";s:7:"linkurl";s:0:"";s:4:"text";s:15:"服务与产品";s:5:"color";s:7:"#333333";s:9:"iconclass";s:14:"icon-x-caidan5";s:7:"signimg";i:0;s:8:"signtext";s:6:"火热";s:8:"linktype";s:4:"page";}s:14:"C1720063367725";a:8:{s:6:"imgurl";s:68:"/solution/28/image/693/20240704/e293e8e61fcf71ccb45c08bcd7d73b55.png";s:7:"linkurl";s:0:"";s:4:"text";s:12:"客户案例";s:5:"color";s:7:"#333333";s:9:"iconclass";s:14:"icon-x-caidan5";s:7:"signimg";i:0;s:8:"signtext";s:6:"火热";s:8:"linktype";s:4:"page";}s:14:"C1720063367726";a:8:{s:6:"imgurl";s:68:"/solution/28/image/693/20240704/b4b4e95c3552ddf8ee49ce9d1d0aadfa.png";s:7:"linkurl";s:0:"";s:4:"text";s:12:"公司动态";s:5:"color";s:7:"#333333";s:9:"iconclass";s:14:"icon-x-caidan5";s:7:"signimg";i:0;s:8:"signtext";s:6:"火热";s:8:"linktype";s:4:"page";}s:14:"C1720063367727";a:7:{s:6:"imgurl";s:68:"/solution/28/image/693/20240704/d926796de700056ff720df3ff9412ce7.png";s:7:"linkurl";s:0:"";s:4:"text";s:12:"联系我们";s:5:"color";s:7:"#333333";s:9:"iconclass";s:14:"icon-x-caidan5";s:7:"signimg";i:0;s:8:"signtext";s:6:"火热";}}s:2:"id";s:4:"menu";}s:14:"M1720063357545";a:4:{s:4:"icon";s:28:"/image/diyimg/diy_title2.png";s:6:"params";a:14:{s:10:"moduleshow";i:1;s:10:"moduletype";s:13:"1,2,3,4,5,6,8";s:5:"title";s:12:"公司介绍";s:6:"title2";s:0:"";s:9:"styledata";s:1:"0";s:6:"repeat";s:6:"repeat";s:9:"positionx";s:4:"left";s:9:"positiony";s:3:"top";s:4:"size";s:1:"0";s:13:"backgroundimg";s:0:"";s:5:"style";s:1:"3";s:8:"moretext";s:0:"";s:7:"linkurl";s:0:"";s:8:"linktype";s:4:"page";}s:5:"style";a:16:{s:10:"background";s:7:"#ffffff";s:6:"colorz";s:7:"#333333";s:6:"colorf";s:7:"#999999";s:9:"linecolor";s:7:"#434343";s:9:"fontsizez";s:2:"17";s:9:"fontsizef";s:2:"13";s:10:"paddingtop";s:2:"20";s:11:"paddingleft";s:2:"10";s:5:"sizew";s:2:"20";s:5:"sizeh";s:2:"20";s:2:"mt";s:2:"10";s:11:"titleweight";s:4:"bold";s:9:"morecolor";s:7:"#999999";s:8:"showcard";i:0;s:7:"topcard";s:1:"1";s:10:"bottomcard";s:1:"1";}s:2:"id";s:6:"title2";}s:14:"M1720063363036";a:5:{s:3:"max";i:5;s:4:"icon";s:30:"/image/diyimg/diy_richtext.png";s:6:"params";a:3:{s:10:"moduleshow";i:1;s:10:"moduletype";s:13:"1,2,3,4,5,6,8";s:7:"content";s:956:"PHA+Jm5ic3A7Jm5ic3A7Jm5ic3A7Jm5ic3A7WFhY5pyJ6ZmQ5YWs5Y+45oiQ56uL5LqOMjAwNeW5tO+8jOaYr+S4gOWutuS4k+S4muS7juS6i1hYWOihjOS4mueahOWFrOWPuOOAguWFrOWPuOaAu+mDqOS9jeS6jlhYWOW4gu+8jOaLpeacieS4gOaUr+mrmOe0oOi0qOeahOeuoeeQhuWboumYn+WSjOS4k+S4mueahOaKgOacr+S6uuWRmOOAguWkmuW5tOadpe+8jOaIkeS7rOS4gOebtOiHtOWKm+S6juS4uuWuouaIt+aPkOS+m+mrmOi0qOmHj+eahOS6p+WTgeWSjOS8mOi0qOeahOacjeWKoe+8jOi1ouW+l+S6huW5v+Wkp+WuouaIt+eahOS/oei1luWSjOWlveivhOOAgjwvcD48cD4mbmJzcDsmbmJzcDsmbmJzcDsmbmJzcDtYWFjmnInpmZDlhazlj7jkuLvopoHku47kuotYWFjkuqflk4HnmoTnlJ/kuqflkozplIDllK7jgILmiJHku6zmi6XmnInlhYjov5vnmoTnlJ/kuqforr7lpIflkozmioDmnK/lm6LpmJ/vvIzog73lpJ/mjInnhaflrqLmiLfnmoTpnIDmsYLlrprliLblkITnp43op4TmoLznmoTkuqflk4HjgILlhazlj7jkuqflk4HkuLvopoHljIXmi6xYWFjjgIFYWFjnrYnvvIzlub/ms5vlupTnlKjkuo7lkITpoobln5/jgILmiJHku6zlp4vnu4jlnZrmjIHku6XotKjph4/msYLnlJ/lrZjvvIzku6Xkv6HoqonmsYLlj5HlsZXnmoTnu4/okKXnkIblv7XvvIzkuLrlrqLmiLfmj5DkvpvkvJjotKjnmoTkuqflk4HlkozmnI3liqHjgII8L3A+PHA+PGJyLz48L3A+";}s:5:"style";a:7:{s:10:"background";s:7:"#ffffff";s:10:"paddingtop";s:2:"10";s:11:"paddingleft";s:2:"10";s:9:"margintop";s:1:"0";s:8:"showcard";i:0;s:7:"topcard";s:1:"1";s:10:"bottomcard";s:1:"0";}s:2:"id";s:8:"richtext";}}',
                'index'=>1
            ]);
            //设置底部菜单
            $db->insert('diy_footmenu', [
                'uniacid' => $id,
                'foot_name' => '新建底部导航',
                'is_index'=>1,
                'menu_info'=>'{"page":{"type":1},"items":{"M1672983950000":{"isfoot":1,"max":1,"params":{"footname":"\u65b0\u5efa\u5e95\u90e8\u5bfc\u822a","moduletype":"","footstyle":1,"navstyle":1,"iconimgshow":1},"style":{"pdw":"15","bgimg":"","bgcolor":"#ffffff","bordercolor":"#f0f0f0","textcolor":"#CBC9CF","textcoloron":"#534D5D","footradiusnum":"13","footradiustype":"2","menubg":"#534D5D","menucolor":"#ffffff","centerbtnheight":"28","centerbtnradius":"7"},"data":{"C1672983950000":{"imgurl":"","imgurlact":"","linkurl":"\/pages\/index\/index","linktype":"page","iconclass":"icon-x-shouye6","text":"\u9996\u9875"},"C1672983950001":{"imgurl":"","imgurlact":"","linkurl":"\/pagesCards\/cardVisited\/cardVisited","linktype":"page","iconclass":"icon-x-wenjian","text":"\u540d\u7247\u5939"},"C1672983950004":{"imgurl":"","imgurlact":"","linkurl":"\/pages\/usercenter\/usercenter","linktype":"page","iconclass":"icon-x-geren2","text":"\u6211\u7684"}},"id":"footmenu"}}}'
            ]);
            $db->commit();
            return $id;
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
            $res = $db->getOne('admin', ['username' => $data['account']]);
            if (!$res) {
                throw new Exception('三方账户异常，请联系管理员');
            }
            $uid=$res['uid'];
            $db->update('applet', [
                'end_time'=>strtotime($data['over_time'])
            ],['adminid' => $uid]);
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