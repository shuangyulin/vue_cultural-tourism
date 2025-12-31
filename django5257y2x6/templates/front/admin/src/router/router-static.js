import Vue from 'vue';
//配置路由
import VueRouter from 'vue-router'
Vue.use(VueRouter);
//1.创建组件
import Index from '@/views/index'
import Home from '@/views/home'
import Login from '@/views/login'
import NotFound from '@/views/404'
import UpdatePassword from '@/views/update-password'
import pay from '@/views/pay'
import register from '@/views/register'
import center from '@/views/center'
	import menpiaoyuding from '@/views/modules/menpiaoyuding/list'
	import news from '@/views/modules/news/list'
	import lvyouluxian from '@/views/modules/lvyouluxian/list'
	import aboutus from '@/views/modules/aboutus/list'
	import ziyuanleixing from '@/views/modules/ziyuanleixing/list'
	import discusslvyouziyuan from '@/views/modules/discusslvyouziyuan/list'
	import jingdianxinxi from '@/views/modules/jingdianxinxi/list'
	import discusswenhuafenxiang from '@/views/modules/discusswenhuafenxiang/list'
	import huodongxinxi from '@/views/modules/huodongxinxi/list'
	import syslog from '@/views/modules/syslog/list'
	import discusshuodongxinxi from '@/views/modules/discusshuodongxinxi/list'
	import baominghuodong from '@/views/modules/baominghuodong/list'
	import discusslvyouluxian from '@/views/modules/discusslvyouluxian/list'
	import lvyouziyuan from '@/views/modules/lvyouziyuan/list'
	import chathelper from '@/views/modules/chathelper/list'
	import jingdianfenlei from '@/views/modules/jingdianfenlei/list'
	import yonghu from '@/views/modules/yonghu/list'
	import chat from '@/views/modules/chat/list'
	import discussjingdianxinxi from '@/views/modules/discussjingdianxinxi/list'
	import fenxiangleixing from '@/views/modules/fenxiangleixing/list'
	import wenhuafenxiang from '@/views/modules/wenhuafenxiang/list'
	import config from '@/views/modules/config/list'
	import huodongleixing from '@/views/modules/huodongleixing/list'
	import newstype from '@/views/modules/newstype/list'


//2.配置路由   注意：名字
export const routes = [{
	path: '/',
	name: '系统首页',
	component: Index,
	children: [{
		// 这里不设置值，是把main作为默认页面
		path: '/',
		name: '系统首页',
		component: Home,
		meta: {icon:'', title:'center', affix: true}
	}, {
		path: '/updatePassword',
		name: '修改密码',
		component: UpdatePassword,
		meta: {icon:'', title:'updatePassword'}
	}, {
		path: '/pay',
		name: '支付',
		component: pay,
		meta: {icon:'', title:'pay'}
	}, {
		path: '/center',
		name: '个人信息',
		component: center,
		meta: {icon:'', title:'center'}
	}
	,{
		path: '/menpiaoyuding',
		name: '门票预定',
		component: menpiaoyuding
	}
	,{
		path: '/news',
		name: '文化宣传',
		component: news
	}
	,{
		path: '/lvyouluxian',
		name: '旅游路线',
		component: lvyouluxian
	}
	,{
		path: '/aboutus',
		name: '关于我们',
		component: aboutus
	}
	,{
		path: '/ziyuanleixing',
		name: '资源类型',
		component: ziyuanleixing
	}
	,{
		path: '/discusslvyouziyuan',
		name: '旅游资源评论',
		component: discusslvyouziyuan
	}
	,{
		path: '/jingdianxinxi',
		name: '景点信息',
		component: jingdianxinxi
	}
	,{
		path: '/discusswenhuafenxiang',
		name: '文化分享评论',
		component: discusswenhuafenxiang
	}
	,{
		path: '/huodongxinxi',
		name: '活动信息',
		component: huodongxinxi
	}
	,{
		path: '/syslog',
		name: '系统日志',
		component: syslog
	}
	,{
		path: '/discusshuodongxinxi',
		name: '活动信息评论',
		component: discusshuodongxinxi
	}
	,{
		path: '/baominghuodong',
		name: '报名活动',
		component: baominghuodong
	}
	,{
		path: '/discusslvyouluxian',
		name: '旅游路线评论',
		component: discusslvyouluxian
	}
	,{
		path: '/lvyouziyuan',
		name: '旅游资源',
		component: lvyouziyuan
	}
	,{
		path: '/chathelper',
		name: '智能助手',
		component: chathelper
	}
	,{
		path: '/jingdianfenlei',
		name: '景点分类',
		component: jingdianfenlei
	}
	,{
		path: '/yonghu',
		name: '用户',
		component: yonghu
	}
	,{
		path: '/chat',
		name: '智能客服',
		component: chat
	}
	,{
		path: '/discussjingdianxinxi',
		name: '景点信息评论',
		component: discussjingdianxinxi
	}
	,{
		path: '/fenxiangleixing',
		name: '分享类型',
		component: fenxiangleixing
	}
	,{
		path: '/wenhuafenxiang',
		name: '文化分享',
		component: wenhuafenxiang
	}
	,{
		path: '/config',
		name: '轮播图管理',
		component: config
	}
	,{
		path: '/huodongleixing',
		name: '活动类型',
		component: huodongleixing
	}
	,{
		path: '/newstype',
		name: '文化宣传分类',
		component: newstype
	}
	]
	},
	{
		path: '/login',
		name: 'login',
		component: Login,
		meta: {icon:'', title:'login'}
	},
	{
		path: '/register',
		name: 'register',
		component: register,
		meta: {icon:'', title:'register'}
	},
	{
		path: '*',
		component: NotFound
	}
]
//3.实例化VueRouter  注意：名字
const router = new VueRouter({
	mode: 'hash',
	/*hash模式改为history*/
	routes // （缩写）相当于 routes: routes
})
const originalPush = VueRouter.prototype.push
//修改原型对象中的push方法
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}
export default router;
