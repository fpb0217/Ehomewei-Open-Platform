<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
const { locale } = useLocale()
</script>

<template>
  <div
    class="node art data-preview"
    aria-hidden="true"
    style="left: 236px; top: 255.5px; width: 712px; height: 532.42px"
  >
    <img
      v-if="locale === 'zh-CN'"
      src="/assets/5128-29411.png"
      width="712"
      height="532.42"
      alt=""
    />
    <div v-else class="settings">
      <div class="sidebar">
        <div class="lights"></div>
        <div
          ><svg viewBox="0 0 16 16">
            <circle
              v-for="(point, i) of [
                [4, 4],
                [12, 4],
                [4, 12],
                [12, 12],
              ]"
              :key="i"
              :cx="point[0]"
              :cy="point[1]"
              r="2.6"
            /></svg
          >General</div
        >
        <div
          ><svg viewBox="0 0 16 16">
            <rect x="2" y="2" width="12" height="9" rx="1.5" />
            <path d="M1 14h14" /></svg
          >Device</div
        >
        <div
          ><svg viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="6.5" />
            <path d="M8 7v5M8 4v1.5" /></svg
          >About &amp; Support</div
        >
      </div>
      <div class="details">
        <strong>Support</strong>
        <div>Updates and support</div>
        <b>EHOMEWEI DESK AI</b>
        <div class="version">
          <b>App Version</b>Update available <b>Check for Updates</b>App and firmware
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.data-preview > img {
  display: block;
  height: 100%;
}
.settings {
  display: flex;
  height: 100%;
  background: #171719;
  border: 1px solid #444;
  border-radius: 20px;
  overflow: hidden;
  color: #f7f7fa;
}
.sidebar {
  width: 173px;
  background: #28282a;
  padding: 15px;
  font:
    13px/46px 'Noto Sans SC',
    sans-serif;
}
.sidebar > div {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 10px;
  white-space: nowrap;
}
.sidebar > div:last-child {
  background: #212123;
  border-radius: 10px;
}
.sidebar svg {
  width: 15px;
  fill: none;
  stroke: currentColor;
}
.sidebar .lights {
  margin: 0 0 23px 4px;
  padding: 0;
  height: 11px;
  width: 11px;
  border-radius: 50%;
  background: #ff7267;
  box-shadow: 18px 0 #ffbd33;
}
.details {
  margin: 26px 28px;
  flex: 1;
  font:
    12px/20px 'Noto Sans SC',
    sans-serif;
  color: #98989f;
}
.details strong {
  display: block;
  color: #fafafa;
  font-size: 23px;
  line-height: 34px;
  margin-bottom: 7px;
}
.details b {
  display: block;
  color: #fafafa;
}
.details > b {
  margin: 17px 0 12px;
  border-top: 1px solid #343436;
  padding-top: 20px;
  font-size: 15px;
}
.version {
  border-radius: 12px;
  padding: 0 19px 20px;
  border: 1px solid #303032;
  background: #212123;
  font-size: 11px;
}
.version b {
  padding-top: 18px;
  font-size: 12px;
}
</style>
