<template>
	<view class="classlist">
		<view class="loadingLayot" v-if="!classList.length && !noData">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<view class="content">
			<navigator :url="'/pages/preview/preview?id='+item._id" class="item" v-for="item in classList" :key="item._id">
				<image :src="item.smallPicurl" mode="aspectFill"></image>
				</navigator>
		</view>
		<view class="loadingLayot" v-if="classList.length ||noData">
			<uni-load-more :status="noData?'noMore':'loading'"></uni-load-more>
		</view>
		<view class="safeHeight">
			
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import{apiGetClassList,apiGetHistoryList}from'@/api/apis.js'
import{onLoad,onUnload,onReachBottom,onShareAppMessage,onShareTimeline} from"@dcloudio/uni-app";
import {gotoHome} from "@/utils/common.js"
const classList=ref([]);
const noData=ref(false);
let pageName;
const queryParams={
	pageNum:1,
	pageSize:12
};
onLoad((enent)=>{
	let{id,name,type}=enent;
	// if(!id)gotoHome();
	if(type)queryParams.type=type;
	if(id)	queryParams.classid=id;

	pageName=name;
	uni.setNavigationBarTitle({
		title:name,
	})
	getClassList();
})
onReachBottom(()=>{
	if(noData.value)return;
	queryParams.pageNum++;
		getClassList();
})
//分类列表
const getClassList=async()=>{
	let res;
	if(queryParams.classid)res=await apiGetClassList(queryParams);
	if(queryParams.type)res=await apiGetHistoryList(queryParams);
classList.value=[...classList.value,...res.data];
if(queryParams.pageSize>res.data.length)noData.value=true;
uni.setStorageSync("storageClassList",classList.value);
}
//分享好友
onShareAppMessage((e)=>{
	return{
		title:"Verdant Whisper-"+pageName,
		path:"/pages/classList/classList?id="+queryParams.classid+"&name="+pageName
	}
})
//分享朋友圈
onShareTimeline(()=>{
	return{
		title:"Verdant Whisper-"+pageName,
		imageUrl:"id="+queryParams.classid+"&name="+pageName
	}
})
onUnload(()=>{
	uni.removeStorageSync("storageClassList");
})
</script>

<style lang="scss" scoped>
.classlist{
	.content{
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap:5rpx;
		padding: 5rpx;
		.item{
			height: 440rpx;
			image{
				width: 100%;
				height: 100%;
				display: block;
			}
		}
	}
}
</style>
