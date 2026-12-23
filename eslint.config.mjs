import withNuxt from './.nuxt/eslint.config.mjs'
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'

export default withNuxt(eslintPluginPrettierRecommended).override(
  'nuxt/vue/rules',
  {
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
)
