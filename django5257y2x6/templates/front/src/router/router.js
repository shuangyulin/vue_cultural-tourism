import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import jingdianfenleiList from '../pages/jingdianfenlei/list'
import jingdianfenleiDetail from '../pages/jingdianfenlei/detail'
import jingdianfenleiAdd from '../pages/jingdianfenlei/add'
import jingdianxinxiList from '../pages/jingdianxinxi/list'
import jingdianxinxiDetail from '../pages/jingdianxinxi/detail'
import jingdianxinxiAdd from '../pages/jingdianxinxi/add'
import menpiaoyudingList from '../pages/menpiaoyuding/list'
import menpiaoyudingDetail from '../pages/menpiaoyuding/detail'
import menpiaoyudingAdd from '../pages/menpiaoyuding/add'
import lvyouluxianList from '../pages/lvyouluxian/list'
import lvyouluxianDetail from '../pages/lvyouluxian/detail'
import lvyouluxianAdd from '../pages/lvyouluxian/add'
import huodongleixingList from '../pages/huodongleixing/list'
import huodongleixingDetail from '../pages/huodongleixing/detail'
import huodongleixingAdd from '../pages/huodongleixing/add'
import huodongxinxiList from '../pages/huodongxinxi/list'
import huodongxinxiDetail from '../pages/huodongxinxi/detail'
import huodongxinxiAdd from '../pages/huodongxinxi/add'
import baominghuodongList from '../pages/baominghuodong/list'
import baominghuodongDetail from '../pages/baominghuodong/detail'
import baominghuodongAdd from '../pages/baominghuodong/add'
import ziyuanleixingList from '../pages/ziyuanleixing/list'
import ziyuanleixingDetail from '../pages/ziyuanleixing/detail'
import ziyuanleixingAdd from '../pages/ziyuanleixing/add'
import lvyouziyuanList from '../pages/lvyouziyuan/list'
import lvyouziyuanDetail from '../pages/lvyouziyuan/detail'
import lvyouziyuanAdd from '../pages/lvyouziyuan/add'
import fenxiangleixingList from '../pages/fenxiangleixing/list'
import fenxiangleixingDetail from '../pages/fenxiangleixing/detail'
import fenxiangleixingAdd from '../pages/fenxiangleixing/add'
import wenhuafenxiangList from '../pages/wenhuafenxiang/list'
import wenhuafenxiangDetail from '../pages/wenhuafenxiang/detail'
import wenhuafenxiangAdd from '../pages/wenhuafenxiang/add'
import chathelperList from '../pages/chathelper/list'
import chathelperDetail from '../pages/chathelper/detail'
import chathelperAdd from '../pages/chathelper/add'
import syslogList from '../pages/syslog/list'
import syslogDetail from '../pages/syslog/detail'
import syslogAdd from '../pages/syslog/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import aboutusList from '../pages/aboutus/list'
import aboutusDetail from '../pages/aboutus/detail'
import aboutusAdd from '../pages/aboutus/add'
import discussjingdianxinxiList from '../pages/discussjingdianxinxi/list'
import discussjingdianxinxiDetail from '../pages/discussjingdianxinxi/detail'
import discussjingdianxinxiAdd from '../pages/discussjingdianxinxi/add'
import discusslvyouluxianList from '../pages/discusslvyouluxian/list'
import discusslvyouluxianDetail from '../pages/discusslvyouluxian/detail'
import discusslvyouluxianAdd from '../pages/discusslvyouluxian/add'
import discusshuodongxinxiList from '../pages/discusshuodongxinxi/list'
import discusshuodongxinxiDetail from '../pages/discusshuodongxinxi/detail'
import discusshuodongxinxiAdd from '../pages/discusshuodongxinxi/add'
import discusslvyouziyuanList from '../pages/discusslvyouziyuan/list'
import discusslvyouziyuanDetail from '../pages/discusslvyouziyuan/detail'
import discusslvyouziyuanAdd from '../pages/discusslvyouziyuan/add'
import discusswenhuafenxiangList from '../pages/discusswenhuafenxiang/list'
import discusswenhuafenxiangDetail from '../pages/discusswenhuafenxiang/detail'
import discusswenhuafenxiangAdd from '../pages/discusswenhuafenxiang/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'jingdianfenlei',
					component: jingdianfenleiList
				},
				{
					path: 'jingdianfenleiDetail',
					component: jingdianfenleiDetail
				},
				{
					path: 'jingdianfenleiAdd',
					component: jingdianfenleiAdd
				},
				{
					path: 'jingdianxinxi',
					component: jingdianxinxiList
				},
				{
					path: 'jingdianxinxiDetail',
					component: jingdianxinxiDetail
				},
				{
					path: 'jingdianxinxiAdd',
					component: jingdianxinxiAdd
				},
				{
					path: 'menpiaoyuding',
					component: menpiaoyudingList
				},
				{
					path: 'menpiaoyudingDetail',
					component: menpiaoyudingDetail
				},
				{
					path: 'menpiaoyudingAdd',
					component: menpiaoyudingAdd
				},
				{
					path: 'lvyouluxian',
					component: lvyouluxianList
				},
				{
					path: 'lvyouluxianDetail',
					component: lvyouluxianDetail
				},
				{
					path: 'lvyouluxianAdd',
					component: lvyouluxianAdd
				},
				{
					path: 'huodongleixing',
					component: huodongleixingList
				},
				{
					path: 'huodongleixingDetail',
					component: huodongleixingDetail
				},
				{
					path: 'huodongleixingAdd',
					component: huodongleixingAdd
				},
				{
					path: 'huodongxinxi',
					component: huodongxinxiList
				},
				{
					path: 'huodongxinxiDetail',
					component: huodongxinxiDetail
				},
				{
					path: 'huodongxinxiAdd',
					component: huodongxinxiAdd
				},
				{
					path: 'baominghuodong',
					component: baominghuodongList
				},
				{
					path: 'baominghuodongDetail',
					component: baominghuodongDetail
				},
				{
					path: 'baominghuodongAdd',
					component: baominghuodongAdd
				},
				{
					path: 'ziyuanleixing',
					component: ziyuanleixingList
				},
				{
					path: 'ziyuanleixingDetail',
					component: ziyuanleixingDetail
				},
				{
					path: 'ziyuanleixingAdd',
					component: ziyuanleixingAdd
				},
				{
					path: 'lvyouziyuan',
					component: lvyouziyuanList
				},
				{
					path: 'lvyouziyuanDetail',
					component: lvyouziyuanDetail
				},
				{
					path: 'lvyouziyuanAdd',
					component: lvyouziyuanAdd
				},
				{
					path: 'fenxiangleixing',
					component: fenxiangleixingList
				},
				{
					path: 'fenxiangleixingDetail',
					component: fenxiangleixingDetail
				},
				{
					path: 'fenxiangleixingAdd',
					component: fenxiangleixingAdd
				},
				{
					path: 'wenhuafenxiang',
					component: wenhuafenxiangList
				},
				{
					path: 'wenhuafenxiangDetail',
					component: wenhuafenxiangDetail
				},
				{
					path: 'wenhuafenxiangAdd',
					component: wenhuafenxiangAdd
				},
				{
					path: 'chathelper',
					component: chathelperList
				},
				{
					path: 'chathelperDetail',
					component: chathelperDetail
				},
				{
					path: 'chathelperAdd',
					component: chathelperAdd
				},
				{
					path: 'syslog',
					component: syslogList
				},
				{
					path: 'syslogDetail',
					component: syslogDetail
				},
				{
					path: 'syslogAdd',
					component: syslogAdd
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'aboutus',
					component: aboutusList
				},
				{
					path: 'aboutusDetail',
					component: aboutusDetail
				},
				{
					path: 'aboutusAdd',
					component: aboutusAdd
				},
				{
					path: 'discussjingdianxinxi',
					component: discussjingdianxinxiList
				},
				{
					path: 'discussjingdianxinxiDetail',
					component: discussjingdianxinxiDetail
				},
				{
					path: 'discussjingdianxinxiAdd',
					component: discussjingdianxinxiAdd
				},
				{
					path: 'discusslvyouluxian',
					component: discusslvyouluxianList
				},
				{
					path: 'discusslvyouluxianDetail',
					component: discusslvyouluxianDetail
				},
				{
					path: 'discusslvyouluxianAdd',
					component: discusslvyouluxianAdd
				},
				{
					path: 'discusshuodongxinxi',
					component: discusshuodongxinxiList
				},
				{
					path: 'discusshuodongxinxiDetail',
					component: discusshuodongxinxiDetail
				},
				{
					path: 'discusshuodongxinxiAdd',
					component: discusshuodongxinxiAdd
				},
				{
					path: 'discusslvyouziyuan',
					component: discusslvyouziyuanList
				},
				{
					path: 'discusslvyouziyuanDetail',
					component: discusslvyouziyuanDetail
				},
				{
					path: 'discusslvyouziyuanAdd',
					component: discusslvyouziyuanAdd
				},
				{
					path: 'discusswenhuafenxiang',
					component: discusswenhuafenxiangList
				},
				{
					path: 'discusswenhuafenxiangDetail',
					component: discusswenhuafenxiangDetail
				},
				{
					path: 'discusswenhuafenxiangAdd',
					component: discusswenhuafenxiangAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
