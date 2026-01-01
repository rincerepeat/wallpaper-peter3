<template>
	<view class="layout">
	<view class="navbar">
		<view class="statusBar" :style="{height:getStatusBarHeight()+'px'}">
			
		</view>
		<view class="titleBar" 
		:style="{height:getTitleBarHeight()+'px'}">
			<view class="title">
			{{title}}	
			</view>
			<navigator url="/pages/search/search">
			<view class="search" >
		<uni-icons type="search" class="icon" color="#888" size="18"></uni-icons>
				 <text class="text">搜索</text>
			</view>
			</navigator>
		</view>
	</view>
	<view class="fill" :style="{height:getStatusBarHeight()+getTitleBarHeight()+'px'}">
		
	</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import {getStatusBarHeight,getTitleBarHeight}from"@/utils/system.js";
defineProps({
	title:{
		type:String,
		default:"壁纸",
	}
})
</script>

<style lang="scss" scoped>
.layout{
	.navbar{
		position: fixed;
		top:0;
		left: 0;
		width: 100%;
		z-index: 99;
		background:
		linear-gradient(to bottom,transparent,#fff 400rpx),
		linear-gradient(to right,#beecd8 20%,#F4E2D8);
		.statusBar{
		}
		.titleBar{
			padding: 0 30rpx;
			display: flex;
			align-items: center;
			.title{
				font-size: 22px;
				font-weight: 700;
				color: $text-font-color-1;
			}
			.search{
				display: flex;
            align-items: center;
				width: 220rpx;
				height: 50rpx;
				border-radius: 60rpx;
				background-color: rgba(255, 255, 255, 0.4);
				border: 1px solid #fff;
				margin-left: 30rpx;
				color:#999;
				font-siize:28rpx;
				.icon{
					margin-left: 5rpx;
				}
				.text{
					padding-left: 10rpx;
				}
			}
		}
	}
	.fill{
		
	}
}
</style>