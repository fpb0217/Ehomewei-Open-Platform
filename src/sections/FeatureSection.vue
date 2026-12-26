<script setup lang="ts">
import ControlToggle from '../components/ControlToggle.vue'
import DataPreview from '../components/DataPreview.vue'
import LogoTrack from '../components/LogoTrack.vue'
import { useLocale } from '../composables/useLocale'
defineProps<{ mobile?: boolean }>()
const { labels } = useLocale()
</script>
<template>
  <template v-if="mobile"
    ><section
      ><h2 class="features-title"
        ><span>{{ labels.imagine }}</span
        ><span>{{ labels.create }}</span></h2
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
              ><h3 id="m5127-26176">{{ labels.features[0].title }}</h3
              ><p id="m5127-26178">{{ labels.features[0].description }}</p></div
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
                  ><small>{{ labels.city }}</small
                  ><b>{{ labels.weather }}</b
                  ><span>{{ labels.range }}</span></div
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
                  ><strong>{{ labels.schedule }}</strong
                  ><small>{{ labels.events }}</small></div
                ></div
              >
              <div class="feature-data-item"
                ><img src="/assets/feature/data-lyrics.svg" alt="" width="28" height="28" /><div
                  ><strong>{{ labels.lyrics }}</strong
                  ><small>{{ labels.song }}</small></div
                ></div
              >
              <div class="feature-data-item"
                ><img src="/assets/feature/data-weather.svg" alt="" width="28" height="28" /><div
                  ><strong>{{ labels.cityWeather }}</strong
                  ><small>{{ labels.forecast }}</small></div
                ></div
              > </div
            ><div class="node feature-copy" id="m5127-26182"
              ><h3 id="m5127-26183">{{ labels.features[1].title }}</h3
              ><p id="m5127-26185">{{ labels.features[1].description }}</p></div
            ><DataPreview id="m5128-29411" /><div class="node data-demo-dots" aria-hidden="true"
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
              ><h3 id="m5128-29662">{{ labels.features[2].title }}</h3
              ><p id="m5128-29664">{{ labels.features[2].description }}</p></div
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
              ><h3 id="m5128-29763">{{ labels.features[3].title }}</h3
              ><p id="m5128-29765">{{ labels.features[3].description }}</p></div
            ><div class="control-demo node" :aria-label="labels.controls"
              ><div class="control-demo-row"
                ><div
                  class="control-demo-tile control-demo-slider"
                  data-slider-demo="brightness"
                  data-value="33"
                ></div
                ><ControlToggle
                  icon="/assets/figma-update/dark.svg"
                  :label="labels.dark"
                  initial
                /><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/screenshot.svg" alt="" /><span>{{
                    labels.screenshot
                  }}</span></button
                ></div
              ><div class="control-demo-row"
                ><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/lock.svg" alt="" /><span>{{
                    labels.lock
                  }}</span></button
                ><div
                  class="control-demo-tile control-demo-slider"
                  data-slider-demo="volume"
                  data-value="77"
                ></div
                ><ControlToggle
                  icon="/assets/figma-update/mute-mic.svg"
                  :label="labels.mic"
                  initial /></div
              ><div class="control-demo-row"
                ><ControlToggle
                  icon="/assets/figma-update/focus.svg"
                  :label="labels.focus"
                /><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/desktop.svg" alt="" /><span>{{
                    labels.desktop
                  }}</span></button
                ><ControlToggle
                  icon="/assets/figma-update/record.svg"
                  :label="labels.record"
                /><button type="button" class="control-demo-tile control-demo-action"
                  ><img src="/assets/figma-update/edit.svg" alt="" /><span>{{
                    labels.edit
                  }}</span></button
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
          ><span>{{ labels.imagine }}</span
          ><span>{{ labels.create }}</span></h2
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
                ><h3 id="n5127-26176">{{ labels.features[0].title }}</h3
                ><p id="n5127-26178">{{ labels.features[0].description }}</p></div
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
                    ><small>{{ labels.city }}</small
                    ><b>{{ labels.weather }}</b
                    ><span>{{ labels.range }}</span></div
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
                    ><strong>{{ labels.schedule }}</strong
                    ><small>{{ labels.events }}</small></div
                  ></div
                >
                <div class="feature-data-item"
                  ><img src="/assets/feature/data-lyrics.svg" alt="" width="28" height="28" /><div
                    ><strong>{{ labels.lyrics }}</strong
                    ><small>{{ labels.song }}</small></div
                  ></div
                >
                <div class="feature-data-item"
                  ><img src="/assets/feature/data-weather.svg" alt="" width="28" height="28" /><div
                    ><strong>{{ labels.cityWeather }}</strong
                    ><small>{{ labels.forecast }}</small></div
                  ></div
                > </div
              ><div class="node feature-copy" id="n5127-26182"
                ><h3 id="n5127-26183">{{ labels.features[1].title }}</h3
                ><p id="n5127-26185">{{ labels.features[1].description }}</p></div
              ><DataPreview id="n5128-29411" /><div class="node data-demo-dots" aria-hidden="true"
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
                ><h3 id="n5128-29662">{{ labels.features[2].title }}</h3
                ><p id="n5128-29664">{{ labels.features[2].description }}</p></div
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
                ><h3 id="n5128-29763">{{ labels.features[3].title }}</h3
                ><p id="n5128-29765">{{ labels.features[3].description }}</p></div
              ><div class="control-demo node" :aria-label="labels.controls"
                ><div class="control-demo-row"
                  ><div
                    class="control-demo-tile control-demo-slider"
                    data-slider-demo="brightness"
                    data-value="33"
                  ></div
                  ><ControlToggle
                    icon="/assets/figma-update/dark.svg"
                    :label="labels.dark"
                    initial
                  /><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/screenshot.svg" alt="" /><span>{{
                      labels.screenshot
                    }}</span></button
                  ></div
                ><div class="control-demo-row"
                  ><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/lock.svg" alt="" /><span>{{
                      labels.lock
                    }}</span></button
                  ><div
                    class="control-demo-tile control-demo-slider"
                    data-slider-demo="volume"
                    data-value="77"
                  ></div
                  ><ControlToggle
                    icon="/assets/figma-update/mute-mic.svg"
                    :label="labels.mic"
                    initial /></div
                ><div class="control-demo-row"
                  ><ControlToggle
                    icon="/assets/figma-update/focus.svg"
                    :label="labels.focus"
                  /><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/desktop.svg" alt="" /><span>{{
                      labels.desktop
                    }}</span></button
                  ><ControlToggle
                    icon="/assets/figma-update/record.svg"
                    :label="labels.record"
                  /><button type="button" class="control-demo-tile control-demo-action"
                    ><img src="/assets/figma-update/edit.svg" alt="" /><span>{{
                      labels.edit
                    }}</span></button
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
