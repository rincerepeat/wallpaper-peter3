<template>
	<view class="classLayout pageBg">
			<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="classify">
			<theme-item v-for="item in classflyList" :key="item._id" :item="item"></theme-item>
		</view>
	</view>
</template>

<script setup>
	import { ref } from "vue";
import {apiGetClassify}from "@/api/apis.js";
	const  classflyList=ref([]);
	const getClassify=async()=>{
		let res=await apiGetClassify({
			pageSize:15,
		});
		classflyList.value=res.data;
		console.log(res.data);
	};
	getClassify();
</script>

<style lang="scss" scoped>
.classify{
	padding: 30rpx;
	display: grid;
	grid-template-columns: repeat(3,1fr);
	gap:15rpx;
}
</style>
