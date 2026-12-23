export default {
  extends: ['stylelint-config-standard', 'stylelint-config-html/vue'],
  rules: {
    // Preserve existing template class names (BEM modifiers, PascalCase).
    'selector-class-pattern': null,
    'property-no-vendor-prefix': null,
  },
}
