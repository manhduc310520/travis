import React from 'react';
import { EditOutlined, UserOutlined } from '@fabi/ui/icons';
import { Input } from '@fabi/ui';

import useLocale from '../../../docs-kit/hooks/useLocale';
import SemanticPreview from '../../../docs-kit/theme/common/SemanticPreview';

const locales = {
  en: {
    root: 'root element',
    input: 'input element',
    prefix: 'prefix element',
    suffix: 'suffix element',
    clear: 'clear button element',
    count: 'count element',
    'button.root': 'button root element',
    'button.icon': 'button icon element',
    'button.content': 'button content element',
  },
};

const App: React.FC = () => {
  const [locale] = useLocale(locales);
  return (
    <SemanticPreview
      componentName="Input.Search"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'prefix', desc: locale.prefix },
        { name: 'input', desc: locale.input },
        { name: 'suffix', desc: locale.suffix },
        { name: 'clear', desc: locale.clear, version: '6.4.0' },
        { name: 'count', desc: locale.count },
        { name: 'button.root', desc: locale['button.root'] },
        { name: 'button.icon', desc: locale['button.icon'] },
        { name: 'button.content', desc: locale['button.content'] },
      ]}
    >
      <Input.Search aria-label="Search"
        loading
        allowClear
        enterButton="Searching..."
        showCount
        prefix={<UserOutlined />}
        suffix={<EditOutlined />}
        defaultValue="Hello, FABi CMS"
      />
    </SemanticPreview>
  );
};

export default App;
