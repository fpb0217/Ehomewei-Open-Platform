<script setup lang="ts">
import { useActions } from '../composables/useActions'
import { useLocale } from '../composables/useLocale'
defineProps<{ mobile?: boolean }>()
const { copy } = useActions()
const { labels } = useLocale()
</script>
<template>
  <template v-if="mobile"
    ><section
      ><h2>{{ labels.prompts }}<br />{{ labels.tools }}</h2
      ><div class="platforms"
        ><img src="/assets/5134-34516.png" alt="" /><img src="/assets/5134-34517.svg" alt="" /><img
          class="deepseek-icon"
          src="/assets/5134-34520.svg"
          alt="DeepSeek" /><img src="/assets/5134-34521.png" alt="" /><img
          src="/assets/5134-34522.png"
          alt="" /><img src="/assets/5134-34523.svg" alt="" /></div
      ><div class="prompt-panel">
        <p class="prompt-body" data-prompt>{{ labels.defaultPrompt }}</p>
        <div class="prompt-actions">
          <button
            class="pill pointer-glow pill-white"
            type="button"
            data-action="copy"
            @click="copy(labels.defaultPrompt)"
            ><span>{{ labels.copyPrompt }}</span></button
          >
          <span>{{ labels.paste }}</span>
          <span class="prompt-hint">{{ labels.hint }}</span>
        </div>
      </div></section
    ></template
  >
  <template v-else
    ><section
      class="node"
      id="n5134-34432"
      style="left: 0px; top: 4022px; width: 1920px; height: 711px"
      ><div
        class="node"
        id="n5134-34433"
        style="left: 780px; top: 100px; width: 360px; height: 116px"
        ><h2
          id="n5134-34434"
          class="node txt"
          style="
            left: 126px;
            top: 0px;
            width: 108px;
            height: 54px;
            font-size: 36px;
            font-family: 'Montserrat', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
            font-weight: 500;
            line-height: 1.5;
            text-align: left;
            color: rgba(255, 255, 255, 1);
            white-space: pre;
          "
          >{{ labels.prompts }}</h2
        ><h2
          id="n5134-34513"
          class="node txt"
          style="
            left: 0px;
            top: 62px;
            width: 360px;
            height: 54px;
            font-size: 36px;
            font-family: 'Montserrat', 'Noto Sans SC', 'Microsoft YaHei', sans-serif;
            font-weight: 500;
            line-height: 1.5;
            text-align: left;
            color: rgba(255, 255, 255, 1);
            white-space: pre;
          "
          >{{ labels.tools }}</h2
        ></div
      ><div
        class="node"
        id="n5134-34515"
        style="left: 752px; top: 264px; width: 416px; height: 56px"
        ><img
          class="node art"
          id="n5134-34516"
          src="/assets/5134-34516.png"
          alt=""
          style="left: 0px; top: 0px; width: 56px; height: 56px" /><img
          class="node art"
          id="n5134-34517"
          src="/assets/5134-34517.svg"
          alt=""
          style="left: 72px; top: 0px; width: 56px; height: 56px" /><img
          class="node art deepseek-icon"
          id="n5134-34518"
          src="/assets/5134-34520.svg"
          alt="DeepSeek"
          style="
            left: 144px;
            top: 0;
            width: 56px;
            height: 56px;
            border-radius: 20px;
            object-fit: contain;
          " /><img
          class="node art"
          id="n5134-34521"
          src="/assets/5134-34521.png"
          alt=""
          style="left: 216px; top: 0px; width: 56px; height: 56px" /><img
          class="node art"
          id="n5134-34522"
          src="/assets/5134-34522.png"
          alt=""
          style="left: 288px; top: 0px; width: 56px; height: 56px" /><img
          class="node art"
          id="n5134-34523"
          src="/assets/5134-34523.svg"
          alt=""
          style="left: 360px; top: 0px; width: 56px; height: 56px" /></div
      ><div class="prompt-panel">
        <p class="prompt-body" data-prompt>{{ labels.defaultPrompt }}</p>
        <div class="prompt-actions">
          <button
            class="pill pointer-glow pill-white"
            type="button"
            data-action="copy"
            @click="copy(labels.defaultPrompt)"
            ><span>{{ labels.copyPrompt }}</span></button
          >
          <span>{{ labels.paste }}</span>
          <span class="prompt-hint">{{ labels.hint }}</span>
        </div>
      </div></section
    ></template
  >
</template>
