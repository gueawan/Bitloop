function stripProdConsolePlugin() {
  return {
    name: 'bitloop-strip-prod-console',
    visitor: {
      CallExpression(path) {
        const callee = path.node.callee;
        if (
          callee &&
          callee.type === 'MemberExpression' &&
          callee.object &&
          callee.object.type === 'Identifier' &&
          callee.object.name === 'console' &&
          callee.property &&
          callee.property.type === 'Identifier' &&
          (callee.property.name === 'log' ||
            callee.property.name === 'debug' ||
            callee.property.name === 'info')
        ) {
          if (path.parentPath && path.parentPath.isExpressionStatement()) {
            path.parentPath.remove();
          } else {
            path.replaceWithSourceString('undefined');
          }
        }
      },
    },
  };
}

module.exports = function (api) {
  const isProd = api.env('production');
  api.cache(() => isProd);
  return {
    presets: ['babel-preset-expo'],
    plugins: isProd ? [stripProdConsolePlugin] : [],
  };
};
