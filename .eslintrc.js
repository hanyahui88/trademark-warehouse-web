module.exports = {
    root: true,
    parser: 'vue-eslint-parser',
    parserOptions: {
        sourceType: 'module'
    },
    env: {
        browser: true
    },
    plugins: [
        'html',
    ],
    extends: [
        // add more generic rulesets here, such as:
        // 'eslint:recommended',
        // 'plugin:vue/vue3-recommended',
        'plugin:vue/recommended' // Use this if you are using Vue.js 2.x.
    ],
    rules: {
        "indent": "off",
        "vue/html-indent": "off",
        "vue/html-closing-bracket-newline": "off",
        "vue/multi-word-component-names": ["off", {
            "ignores": []
        }],
        "vue/html-self-closing": ["error", {
            "html": {
              "void": "always",
              "normal": "never",
              "component": "never"
            },
            "svg": "always",
            "math": "always"
        }],
        "vue/order-in-components": "off",
        "vue/attributes-order": "off",
        "vue/mustache-interpolation-spacing": "off",
        "vue/html-indent": "off",
        "vue/html-indent": "off",
        "vue/max-attributes-per-line": ['off', {
            "singleline": 10,
            "multiline": {
              "max": 1,
              "allowFirstLine": false
            }
          }],
        "vue/no-v-html": "off",
        'vue/singleline-html-element-content-newline': 'off',
        'vue/multiline-html-element-content-newline': 'off',
        "vue/first-attribute-linebreak": ["error", {
            "singleline": "ignore",
            "multiline": "ignore"
        }],
        'vue/no-lone-template': 'off',
    }
}
