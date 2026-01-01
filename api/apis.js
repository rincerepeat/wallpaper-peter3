import{request}from "@/utils/request.js"

export function apiGetBanner(){
// return request({url:"/homeBanner", baseURL: "http://localhost:3000/api/bizhi"});
return request({url:"/homeBanner"});
};
//每日推荐
export function apiGetRecommendation(){
	return request({url:"/randomWall"})
};
//公告列表
export function apiGetAnnouncementList(data={}){
	return request({
		url:"/wallNewsList",
		data
	})
};
export function apiGetClassify(data={}){
		return request({
			url:"/classify",
			data,
		})
};
export function apiGetClassList(data={}){
		return request({
			url:"/wallList",
			data,
		})
};
export function apiGetSetupScore(data={}){
		return request({
			url:"/setupScore",
			data,
		})
};
export function apiWriteDownload(data={}){
		return request({
			url:"/downloadWall",
			data,
		})
};
//单张壁纸
export function apiGetDetailWall(data={}){
		return request({
			url:"/detailWall",
			data,
		})
};
export function apiGetUserInfo(data={}){
		return request({
			url:"/userInfo",
			data,
		})
};
export function apiGetHistoryList(data={}){
		return request({
			url:"/userWallList",
			data,
		})
};
//公告详情
export function apiGetNoticeDetail(data={}){
		return request({
			url:"/wallNewsDetail",
			data,
		})
};
//搜索壁纸
export function apiGetSearchWall(data={}){
		return request({
			url:"/searchWall",
			data,
		})
};