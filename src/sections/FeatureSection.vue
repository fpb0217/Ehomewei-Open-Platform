<script setup lang="ts">
import LogoTrack from '../components/LogoTrack.vue'
import { features } from '../content/features'
defineProps<{ mobile?: boolean }>()
</script>
<template>
  <template v-if="mobile"
    ><section
      ><h2 class="features-title"><span>发挥想象</span><span>创造无限可能</span></h2
      ><div class="gallery"
        ><div class="feature-shell"
          ><div
            class="node feature feature-visual"
            id="m5127-26174"
            style="
              left: 0px;
              top: 0px;
              width: 600px;
              height: 540px;
              background: rgba(255, 255, 255, 0.07000000029802322);
              box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
              border-radius: 20px;
              overflow: hidden;
            "
            ><div class="node feature-copy" id="m5127-26175"
              ><h3 id="m5127-26176">{{ features[0].title }}</h3
              ><p id="m5127-26178">{{ features[0].description }}</p></div
            >
            <div class="node visual-stack" aria-hidden="true">
              <div class="visual-pane visual-wall"
                ><img src="/assets/feature/visual-wallpaper.webp" alt="" width="388" height="259"
              /></div>
              <div class="visual-pane visual-clear"></div>
              <div class="visual-pane visual-frost"></div>
              <div class="visual-pane visual-rim"></div>
              <div class="visual-pane visual-inset"></div>
              <div class="visual-weather">
                <img
                  src="/assets/feature/visual-weather.svg"
                  alt=""
                  width="37.9348"
                  height="27.4748"
                />
                <div
                  ><small>广东省 深圳市</small><b>多云 28°C</b
                  ><span>最低24°&#x3000;最高32°</span></div
                >
              </div>
            </div>
          </div></div
        ><div class="feature-shell"
          ><div
            class="node feature"
            id="m5127-26181"
            style="
              left: 632px;
              top: 0px;
              width: 600px;
              height: 540px;
              background: rgba(255, 255, 255, 0.07000000029802322);
              box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
              border-radius: 20px;
              overflow: hidden;
            "
            ><div class="node feature-data-list" aria-hidden="true">
              <div class="feature-data-item"
                ><img src="/assets/feature/data-calendar.svg" alt="" width="28" height="28" /><div
                  ><strong>日程管理</strong><small>设备已记录的行程规划</small></div
                ></div
              >
              <div class="feature-data-item"
                ><img src="/assets/feature/data-lyrics.svg" alt="" width="28" height="28" /><div
                  ><strong>专辑/歌词</strong><small>自动获取歌曲专辑/歌词</small></div
                ></div
              >
              <div class="feature-data-item"
                ><img src="/assets/feature/data-weather.svg" alt="" width="28" height="28" /><div
                  ><strong>城市天气</strong><small>获取对应城市的实时天气</small></div
                ></div
              > </div
            ><div class="node feature-copy" id="m5127-26182"
              ><h3 id="m5127-26183">{{ features[1].title }}</h3
              ><p id="m5127-26185">{{ features[1].description }}</p></div
            ><img
              class="node art data-preview"
              id="m5128-29411"
              src="/assets/5128-29411.png"
              alt=""
              style="left: 236px; top: 255.5px; width: 712px; height: 532.42px" /><div
              class="node data-demo-dots"
              aria-hidden="true"
              ><i></i><i></i><i></i></div></div></div
        ><div class="feature-shell"
          ><div
            class="node feature"
            id="m5128-26519"
            style="
              left: 0px;
              top: 0px;
              width: 600px;
              height: 540px;
              background: rgba(255, 255, 255, 0.07000000029802322);
              box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
              border-radius: 20px;
              overflow: hidden;
            "
            ><div class="node feature-copy" id="m5128-29661"
              ><h3 id="m5128-29662">{{ features[2].title }}</h3
              ><p id="m5128-29664">{{ features[2].description }}</p></div
            ><div class="node assistant-demo" data-assistant-demo></div
            ><div class="node ai-logo-strip"><LogoTrack /></div></div></div
        ><div class="feature-shell"
          ><div
            class="node feature"
            id="m5128-26577"
            style="
              left: 632px;
              top: 0px;
              width: 600px;
              height: 540px;
              background: rgba(255, 255, 255, 0.07000000029802322);
              box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
              border-radius: 20px;
              overflow: hidden;
            "
            ><div class="node feature-copy" id="m5128-29762"
              ><h3 id="m5128-29763">{{ features[3].title }}</h3
              ><p id="m5128-29765">{{ features[3].description }}</p></div
            ><div class="control-demo node" aria-label="控制中心示意"
              ><div class="control-demo-row"
                ><div
                  class="control-demo-tile control-demo-slider"
                  data-slider-demo="brightness"
                  data-label="亮度"
                  data-value="33"
                ></div
                ><button
                  type="button"
                  class="control-demo-tile control-demo-toggle"
                  aria-pressed="true"
                  ><span class="control-demo-icon on"
                    ><img src="/assets/figma-update/dark.svg" alt="" /></span
                  ><span>深色模式<small>开启</small></span></button
                ><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/screenshot.svg" alt="" /><span>截屏</span></button
                ></div
              ><div class="control-demo-row"
                ><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/lock.svg" alt="" /><span>锁定</span></button
                ><div
                  class="control-demo-tile control-demo-slider"
                  data-slider-demo="volume"
                  data-label="音量"
                  data-value="77"
                ></div
                ><button
                  type="button"
                  class="control-demo-tile control-demo-toggle"
                  aria-pressed="true"
                  ><span class="control-demo-icon on"
                    ><img src="/assets/figma-update/mute-mic.svg" alt="" /></span
                  ><span>禁用麦克风<small>开启</small></span></button
                ></div
              ><div class="control-demo-row"
                ><button
                  type="button"
                  class="control-demo-tile control-demo-toggle"
                  aria-pressed="false"
                  ><span class="control-demo-icon"
                    ><img src="/assets/figma-update/focus.svg" alt="" /></span
                  ><span>专注模式<small>关闭</small></span></button
                ><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/desktop.svg" alt="" /><span
                    >回到桌面</span
                  ></button
                ><button
                  type="button"
                  class="control-demo-tile control-demo-toggle"
                  aria-pressed="false"
                  ><span class="control-demo-icon"
                    ><img src="/assets/figma-update/record.svg" alt="" /></span
                  ><span>录制屏幕<small>关闭</small></span></button
                ><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/edit.svg" alt="" /><span>编辑</span></button
                ></div
              ></div
            ></div
          ></div
        ></div
      ></section
    ></template
  >
  <template v-else
    ><section
      class="node"
      id="n5130-31854"
      style="left: 0px; top: 1622px; width: 1920px; height: 1600px; overflow: hidden"
      ><div class="node" id="n5128-31852" style="left: 0px; top: 0px; width: 1920px; height: 1600px"
        ><h2 class="node features-title" id="n5127-26172"
          ><span>发挥想象</span><span>创造无限可能</span></h2
        ><div
          class="node"
          id="n5128-26702"
          style="left: 344px; top: 320px; width: 1232px; height: 1112px"
          ><div
            class="node"
            id="n5128-26516"
            style="left: 0px; top: 0px; width: 1232px; height: 540px"
            ><div
              class="node feature feature-visual"
              id="n5127-26174"
              style="
                left: 0px;
                top: 0px;
                width: 600px;
                height: 540px;
                background: rgba(255, 255, 255, 0.07000000029802322);
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
                border-radius: 20px;
                overflow: hidden;
              "
              ><div class="node feature-copy" id="n5127-26175"
                ><h3 id="n5127-26176">{{ features[0].title }}</h3
                ><p id="n5127-26178">{{ features[0].description }}</p></div
              >
              <div class="node visual-stack" aria-hidden="true">
                <div class="visual-pane visual-wall"
                  ><img src="/assets/feature/visual-wallpaper.webp" alt="" width="388" height="259"
                /></div>
                <div class="visual-pane visual-clear"></div>
                <div class="visual-pane visual-frost"></div>
                <div class="visual-pane visual-rim"></div>
                <div class="visual-pane visual-inset"></div>
                <div class="visual-weather">
                  <img
                    src="/assets/feature/visual-weather.svg"
                    alt=""
                    width="37.9348"
                    height="27.4748"
                  />
                  <div
                    ><small>广东省 深圳市</small><b>多云 28°C</b
                    ><span>最低24°&#x3000;最高32°</span></div
                  >
                </div>
              </div> </div
            ><div
              class="node feature"
              id="n5127-26181"
              style="
                left: 632px;
                top: 0px;
                width: 600px;
                height: 540px;
                background: rgba(255, 255, 255, 0.07000000029802322);
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
                border-radius: 20px;
                overflow: hidden;
              "
              ><div class="node feature-data-list" aria-hidden="true">
                <div class="feature-data-item"
                  ><img src="/assets/feature/data-calendar.svg" alt="" width="28" height="28" /><div
                    ><strong>日程管理</strong><small>设备已记录的行程规划</small></div
                  ></div
                >
                <div class="feature-data-item"
                  ><img src="/assets/feature/data-lyrics.svg" alt="" width="28" height="28" /><div
                    ><strong>专辑/歌词</strong><small>自动获取歌曲专辑/歌词</small></div
                  ></div
                >
                <div class="feature-data-item"
                  ><img src="/assets/feature/data-weather.svg" alt="" width="28" height="28" /><div
                    ><strong>城市天气</strong><small>获取对应城市的实时天气</small></div
                  ></div
                > </div
              ><div class="node feature-copy" id="n5127-26182"
                ><h3 id="n5127-26183">{{ features[1].title }}</h3
                ><p id="n5127-26185">{{ features[1].description }}</p></div
              ><img
                class="node art data-preview"
                id="n5128-29411"
                src="/assets/5128-29411.png"
                alt=""
                style="left: 236px; top: 255.5px; width: 712px; height: 532.42px" /><div
                class="node data-demo-dots"
                aria-hidden="true"
                ><i></i><i></i><i></i></div></div></div
          ><div
            class="node"
            id="n5128-26518"
            style="left: 0px; top: 572px; width: 1232px; height: 540px"
            ><div
              class="node feature"
              id="n5128-26519"
              style="
                left: 0px;
                top: 0px;
                width: 600px;
                height: 540px;
                background: rgba(255, 255, 255, 0.07000000029802322);
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
                border-radius: 20px;
                overflow: hidden;
              "
              ><div class="node feature-copy" id="n5128-29661"
                ><h3 id="n5128-29662">{{ features[2].title }}</h3
                ><p id="n5128-29664">{{ features[2].description }}</p></div
              ><div class="node assistant-demo" data-assistant-demo></div
              ><div class="node ai-logo-strip"><LogoTrack /></div></div
            ><div
              class="node feature"
              id="n5128-26577"
              style="
                left: 636px;
                top: 0px;
                width: 600px;
                height: 540px;
                background: rgba(255, 255, 255, 0.07000000029802322);
                box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.10000000149011612);
                border-radius: 20px;
                overflow: hidden;
              "
              ><div class="node feature-copy" id="n5128-29762"
                ><h3 id="n5128-29763">{{ features[3].title }}</h3
                ><p id="n5128-29765">{{ features[3].description }}</p></div
              ><div class="control-demo node" aria-label="控制中心示意"
                ><div class="control-demo-row"
                  ><div
                    class="control-demo-tile control-demo-slider"
                    data-slider-demo="brightness"
                    data-label="亮度"
                    data-value="33"
                  ></div
                  ><button
                    type="button"
                    class="control-demo-tile control-demo-toggle"
                    aria-pressed="true"
                    ><span class="control-demo-icon on"
                      ><img src="/assets/figma-update/dark.svg" alt="" /></span
                    ><span>深色模式<small>开启</small></span></button
                  ><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/screenshot.svg" alt="" /><span
                      >截屏</span
                    ></button
                  ></div
                ><div class="control-demo-row"
                  ><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/lock.svg" alt="" /><span>锁定</span></button
                  ><div
                    class="control-demo-tile control-demo-slider"
                    data-slider-demo="volume"
                    data-label="音量"
                    data-value="77"
                  ></div
                  ><button
                    type="button"
                    class="control-demo-tile control-demo-toggle"
                    aria-pressed="true"
                    ><span class="control-demo-icon on"
                      ><img src="/assets/figma-update/mute-mic.svg" alt="" /></span
                    ><span>禁用麦克风<small>开启</small></span></button
                  ></div
                ><div class="control-demo-row"
                  ><button
                    type="button"
                    class="control-demo-tile control-demo-toggle"
                    aria-pressed="false"
                    ><span class="control-demo-icon"
                      ><img src="/assets/figma-update/focus.svg" alt="" /></span
                    ><span>专注模式<small>关闭</small></span></button
                  ><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/desktop.svg" alt="" /><span
                      >回到桌面</span
                    ></button
                  ><button
                    type="button"
                    class="control-demo-tile control-demo-toggle"
                    aria-pressed="false"
                    ><span class="control-demo-icon"
                      ><img src="/assets/figma-update/record.svg" alt="" /></span
                    ><span>录制屏幕<small>关闭</small></span></button
                  ><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/edit.svg" alt="" /><span>编辑</span></button
                  ></div
                ></div
              ></div
            ></div
          ></div
        ></div
      ></section
    ></template
  >
</template>
