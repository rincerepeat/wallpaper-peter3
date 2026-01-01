let system=uni.getSystemInfoSync();
export let getStatusBarHeight=()=>system.statusBarHeight || 15;
export const getTitleBarHeight=()=>{
	if(uni.getMenuButtonBoundingClientRect()){
		let {top,height}=uni.getMenuButtonBoundingClientRect();
		let titleBarHeight=(top-getStatusBarHeight())*2 +height;
		return titleBarHeight;
	}else{
		return 40;
	}
}
export const getNavBarHeight=()=>getStatusBarHeight()+getTitleBarHeight();
//抖音小程序处理
// export const getLeftIcon=()=>{
// 	if(tt.getCustomButtonBoundingClientRect){
// 		let{leftIcon:{left,width}} ==tt.getCustomButtonBoundingClientRect();
// 		return left+parseInt(width)+5;
// 	}else{return 0;}
// }