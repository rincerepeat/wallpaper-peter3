<template>
<view class="homeLayout pageBg">
	<custom-nav-bar title="推荐"></custom-nav-bar>
	<view class="banner">
		<swiper indicator-dots indicator-color="rgba(255,255,255,0.5)" indicator-active-color="#ccc" autoplay circular>
			<swiper-item v-for="item in bannerList" :key="item._id">
				<navigator v-if="item.target=='miniProgram'" :url="item.url" class="navi"
				target="miniProgram"
				:app-id="item.appid"
				>
					<image :src="item.picurl" mode="aspectFill"></image>
				</navigator>
				<navigator v-else :url="`/pages/classlist/classlist?${item.url}`" class="navi">
					<image :src="item.picurl" mode="aspectFill"></image>
				</navigator>
			</swiper-item>
		</swiper>
	</view>
	<view class="notice">
		<view class="left">
			<uni-icons type="sound-filled" size="20" ></uni-icons>
			<text class="text">公告</text>
		</view>
		<view class="center">
			<swiper vertical autoplay interval="1500" duration="300" circular>
				<swiper-item v-for="item in announcementList" :key="item._id">
					<navigator :url="'/pages/notice/detail?id='+item._id">
						{{item.title}}
					</navigator>
					</swiper-item>
			</swiper>
		</view>
		<view class="right">
			<uni-icons type="forward" size="20" color="#333"></uni-icons>
		</view>
	</view>
	<view class="select">
		<common-titile>
			<template #name>
				每日推荐
			</template>
			<template #custom>
				<view class="date">
					<uni-icons type="calendar" size="18" ></uni-icons>
					<view class="text">
						<uni-dateformat :date="Date.now()" format="dd日"></uni-dateformat>
					</view>
				</view>
			</template>
		</common-titile>
		<view class="content">
			<scroll-view scroll-x="true" >
				<view class="box" @click="goPreview(item._id)" v-for="item in recommendationList" :key="item._id">
					<image :src="item.smallPicurl" mode="aspectFill"></image>
				</view>
			</scroll-view>
		</view>
	</view>
	<view class="theme">
		<common-titile>
			<template #name>
				专题精选
			</template>
			<template #custom>
				<navigator url="/pages/classify/classify" open-type="reLaunch" class="more">More+</navigator>
			</template>
		</common-titile>
		<view class="content">
			<theme-item v-for="item in classflyList" :key="item._id" :item="item"></theme-item>
			<theme-item :isMore="true"></theme-item>
		</view>
	</view>
</view>
</template>

<script setup>
	import{onShareAppMessage,onShareTimeline } from"@dcloudio/uni-app";
import { ref } from 'vue';
import {apiGetBanner,apiGetRecommendation,apiGetAnnouncementList,apiGetClassify}from "@/api/apis.js";
const recommendationList=ref([]);
	const bannerList=ref([]);
	const announcementList=ref([]);
	const  classflyList=ref([])
	const goPreview=(id)=>{
			uni.setStorageSync("storageClassList",recommendationList.value);
		uni.navigateTo({
			url:"/pages/preview/preview?id="+id,
		})

	}
//首页海报接口
const getBanner=async()=>{
	let res=await apiGetBanner();
		bannerList.value=res.data;
}
//每日推荐
const getRecommendation=async()=>{
 let res=await apiGetRecommendation();
		recommendationList.value=res.data;
} 
//公告列表
const getAnnouncementList=async()=>{
	let res=await apiGetAnnouncementList({select:true});
   announcementList.value=res.data;
	
}
const getClassify=async()=>{
	let res=await apiGetClassify({select:true});
	classflyList.value=res.data;
	console.log(classflyList.value);
}
//分享好友
onShareAppMessage(()=>{
	return{
		title:"Verdant Whisper",
		path:"/pages/index/index"
	}
})
//分享朋友圈
onShareTimeline(()=>{
	return{
		title:"Verdant Whisper",
		imageUrl:"/static/images/logo.png"
	}
})
getBanner();
getRecommendation();
getAnnouncementList();
getClassify();
</script>

<style lang="scss" scoped>
	.homeLayout{
		.banner{
			width: 750rpx;
			padding: 30rpx 0;
			swiper{
				width: 750rpx;
				height: 340rpx;
				&-item{
				  width: 100%;
					  height: 100%;
					  padding: 0 30rpx;
					  .navi{
						  width: 100%;
						  height: 100%;
						  image{
						  						  width: 100%;
						  						  height: 100%;
						  						  border-radius: 10rpx;
						  }
					  }

				}
			}
		}
		.notice{
			display: flex;
			width: 690rpx;
			height: 80rpx;
			background:#f9f9f9;
			    margin: 0 auto;
				border: 80rpx;
				line-height: 80rpx;
				.left{
					display: flex;
					justify-content: center;
					align-items: center;
					width: 140rpx;
					:deep(){
						.uni-icons{
							color:$brand-theme-color !important;
						}
					}
					.text{
						color: $brand-theme-color;
						font-weight: 600;
						font-size: 28rpx;
					}
				}
				.center{
					flex: 1;
					swiper{
						height: 100%;
						&-item{
							height: 100%;
							font-size: 30rpx;
							color: #666;
							overflow: hidden;
							white-space: nowrap;
							text-overflow: ellipsis;
						}
					}
				}
				.right{
					display: flex;
					justify-content: center;
					align-items: center;
					width: 70rpx;
				}
		}
		.select{
			padding-top: 50rpx;
			.date{
				display: flex;
				justify-content: center;
                 align-items: center;
				color:$brand-theme-color;
				:deep(){
					.uni-icons{
						color:$brand-theme-color !important;
					}
				}
				.text{
					margin-left: 5rpx;
				}
			}
			.content{
				width: 720rpx;
			 margin-left: 30rpx;
			 margin-top: 30rpx;
			 scroll-view{
				 white-space: nowrap;
				 .box{
					 width: 200rpx;
				    height:430rpx;
					margin-right: 15rpx;
					display: inline-block;
		
					image{
						width: 100%;
						height: 100%;
					border-radius: 10rpx;
					}
				 }
				 .box:last-child{margin-right:30rpx}
			 }
			}
		}
		.theme{
			padding: 50rpx 0;
			.more{
				font-size:32rpx;
			}
			.content{
				margin-top: 30rpx;
				padding: 0 30rpx;
				display: grid;
                  gap:15rpx;
		    grid-template-columns: repeat(3,1fr);
			}
		}
	}
</style>
