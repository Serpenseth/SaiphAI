const PathUtils = {
  getExt(filePath) {
    const extension = filePath.split('.').pop().toLowerCase();
    const extToLang = {
      js: 'javascript', ts: 'typescript', jsx: 'javascript',
      tsx: 'typescript', py: 'python', pyw: 'python', java: 'java',
      c: 'c', cpp: 'cpp', cs: 'csharp',
      html: 'xml', css: 'css', json: 'json',
      md: 'markdown',xml: 'xml', yml: 'yaml',
      yaml: 'yaml', sh: 'bash', sql: 'sql',
      php: 'php', rb: 'ruby', go: 'go',
      rs: 'rust', kt: 'kotlin', swift: 'swift',
      scala: 'scala', r: 'r', lua: 'lua',
    };

    const language = extToLang[extension] || extension || 'plaintext';
    return language;
  },
}

export { PathUtils };
