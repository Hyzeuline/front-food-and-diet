module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'refactor', 'test', 'chore', 'ci', 'style', 'docs', 'perf', 'build', 'revert'],
    ],
  },
};
